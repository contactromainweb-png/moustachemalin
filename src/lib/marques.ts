import fs from "node:fs";
import path from "node:path";

// Marques qui ont autorisé par écrit leurs images officielles (CLAUDE.md §2 bis) : content/marques.json.
// `liens` : slug de la fiche produit (content/products/<slug>.json) → lien d'affiliation de la marque.
// Pas de lien = pas de bouton « Voir chez … » sur la fiche.
export type Marque = {
  nom: string;
  credit: string; // texte exact demandé par la marque, affiché sous chaque image
  autorisation: string; // service de la marque et date, sans nom de personne (jamais affiché sur le site)
  plateforme: string;
  liens: Record<string, string>;
};

type Fiche = { slug: string; brand: string };

// Arrête le build si un lien n'est pas en https://, ou s'il vise une fiche inconnue ou d'une autre marque.
export function verifierMarques(marques: Record<string, Marque>, fiches: Fiche[]) {
  for (const [cle, m] of Object.entries(marques)) {
    for (const champ of ["nom", "credit", "autorisation", "plateforme"] as const) {
      if (!m[champ]) throw new Error(`content/marques.json : « ${champ} » manque pour ${cle}`);
    }
    for (const [slug, lien] of Object.entries(m.liens)) {
      if (!lien.startsWith("https://") || !URL.canParse(lien)) {
        throw new Error(`content/marques.json : le lien ${cle} de ${slug} doit être en https:// (reçu : « ${lien} »)`);
      }
      const fiche = fiches.find((f) => f.slug === slug);
      if (!fiche) throw new Error(`content/marques.json : fiche inconnue « ${slug} » (${cle})`);
      if (fiche.brand !== m.nom) throw new Error(`content/marques.json : ${slug} n'est pas un produit ${m.nom}`);
    }
  }
  return marques;
}

const lire = (fichier: string) => JSON.parse(fs.readFileSync(path.join(process.cwd(), "content", fichier), "utf8"));

let cache: Record<string, Marque> | null = null;

export function toutesLesMarques(): Record<string, Marque> {
  if (cache) return cache;
  const fiches = fs
    .readdirSync(path.join(process.cwd(), "content/products"))
    .filter((f) => f.endsWith(".json"))
    .map((f) => lire(`products/${f}`) as Fiche);
  cache = verifierMarques(lire("marques.json"), fiches);
  return cache;
}

export function getMarque(cle: string): Marque {
  const m = toutesLesMarques()[cle];
  if (!m) throw new Error(`Marque « ${cle} » absente de content/marques.json : pas d'autorisation, pas d'image`);
  return m;
}

// Le lien vers le site de la marque pour une fiche, ou null (aucun bouton).
export function lienMarque(p: Fiche): { marque: string; href: string } | null {
  const m = Object.values(toutesLesMarques()).find((x) => x.nom === p.brand);
  const href = m?.liens[p.slug];
  return m && href ? { marque: m.nom, href } : null;
}
