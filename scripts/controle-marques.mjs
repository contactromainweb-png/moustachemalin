// Contrôle des images officielles de marques (CLAUDE.md §2 bis), lancé après chaque construction (postbuild).
// Échoue si une image de /marques/ : n'a pas le crédit exact de sa marque juste dessous, s'affiche sur une page qui
// ne présente aucun produit de cette marque, sur l'accueil, en image de partage ou en épingle Pinterest.
import fs from "node:fs";
import path from "node:path";

const RACINE = path.join(process.cwd(), ".next", "server", "app");
const lire = (f) => JSON.parse(fs.readFileSync(path.join(process.cwd(), "content", f), "utf8"));
const marques = lire("marques.json");
const produits = fs.readdirSync(path.join(process.cwd(), "content/products")).map((f) => lire(`products/${f}`));

const fichiersHtml = (dossier) =>
  fs.readdirSync(dossier, { withFileTypes: true }).flatMap((d) => {
    const chemin = path.join(dossier, d.name);
    return d.isDirectory() ? fichiersHtml(chemin) : d.name.endsWith(".html") ? [chemin] : [];
  });
const adresse = (f) => {
  const rel = path.relative(RACINE, f).replaceAll(path.sep, "/").replace(/\.html$/, "");
  return rel === "index" ? "/" : `/${rel}/`;
};
// Espaces fines et insécables ramenées à une espace simple ; balises et commentaires retirés.
const texte = (h) => h.replace(/<!--[\s\S]*?-->|<[^>]+>/g, "").replace(/&#x202f;|&nbsp;|[  ]/gi, " ").trim();

const erreurs = [];
let images = 0;
for (const f of fichiersHtml(RACINE)) {
  const url = adresse(f);
  const html = fs.readFileSync(f, "utf8").replace(/<(script|style|template)\b[\s\S]*?<\/\1>/gi, "");
  const tete = html.slice(0, html.indexOf("</head>"));
  if (/<meta[^>]+marques(?:\/|%2F)/i.test(tete) || /<link[^>]+rel="image_src"[^>]+marques/i.test(tete)) {
    erreurs.push(`${url} : image de marque utilisée comme image de partage`);
  }
  if (/data-pin-media="[^"]*\/marques\//.test(html)) erreurs.push(`${url} : image de marque proposée à Pinterest`);
  const figures = [...html.matchAll(/<figure\b[^>]*data-marque="([^"]+)"[^>]*>([\s\S]*?)<\/figure>/g)];
  const balises = [...html.matchAll(/<img\b[^>]*>/g)].filter((m) => /marques(?:\/|%2F)(?:petkit|neakasa|[a-z-]+)(?:\/|%2F)/i.test(m[0]));
  images += balises.length;
  if (balises.length !== figures.length) erreurs.push(`${url} : image de marque sans le composant ImageMarque`);
  for (const [, cle, contenu] of figures) {
    const m = marques[cle];
    const legende = texte(contenu.match(/<figcaption\b[^>]*>([\s\S]*?)<\/figcaption>/)?.[1] ?? "");
    if (!m) erreurs.push(`${url} : marque « ${cle} » sans autorisation`);
    else if (legende !== m.credit) erreurs.push(`${url} : crédit « ${legende} » au lieu de « ${m.credit} »`);
    if (url === "/") erreurs.push("/ : pas d'image de marque sur l'accueil");
    if (url === "/credits-photos/") continue;
    if (!produits.some((p) => p.brand === m?.nom && html.includes(`id="${p.asin}"`))) {
      erreurs.push(`${url} : image ${cle} sur une page sans fiche de cette marque`);
    }
  }
}

console.log(`Contrôle des images de marques : ${images} images lues.`);
if (erreurs.length) {
  console.error(`Erreurs :\n  ${[...new Set(erreurs)].join("\n  ")}`);
  process.exit(1);
}
console.log("Crédits exacts, images seulement sur les pages de leurs produits.\n");
