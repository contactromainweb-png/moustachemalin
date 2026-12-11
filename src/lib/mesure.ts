// Mesure d'audience sans cookie : Umami Cloud ou GoatCounter, au choix de Romain (offres gratuites).
// Rien n'est chargé tant que la variable de l'outil choisi n'est pas renseignée sur Netlify :
//   NEXT_PUBLIC_UMAMI_ID = identifiant du site dans Umami (« Website ID »)
//   NEXT_PUBLIC_GOATCOUNTER = code du compte GoatCounter (ex. « moustachemalin » pour moustachemalin.goatcounter.com)
// La page Confidentialité décrit automatiquement l'outil activé.
// Choix de Romain : Umami Cloud. Website ID de Moustache Malin, à mettre dans NEXT_PUBLIC_UMAMI_ID sur Netlify
// SEULEMENT au branchement du domaine moustachemalin.fr (pas avant) : 92f20f01-6d02-46b2-ad67-6ac0a1f3c43a
// (équivaut au script <script defer src="https://cloud.umami.is/script.js" data-website-id="…"> fourni par Umami).
export const UMAMI_ID = process.env.NEXT_PUBLIC_UMAMI_ID;
export const GOATCOUNTER = process.env.NEXT_PUBLIC_GOATCOUNTER;
export const MESURE_ACTIVE = Boolean(UMAMI_ID || GOATCOUNTER);

// Où se trouvait le lien cliqué : résumé (TopPicks), tableau (ComparisonTable), fiche (ProductCard), encadré (ProductBox),
// avis (lien « Lire les avis clients sur Amazon » sous une fiche).
export type Emplacement = "résumé" | "tableau" | "fiche" | "encadré" | "notre-choix" | "avis" | "quiz";

type FenetreMesure = Window & {
  umami?: { track: (nom: string, donnees: Record<string, string>) => void };
  goatcounter?: { count: (vars: { path: string; title: string; event: boolean }) => void };
};

// Un clic sur un bouton « Voir chez <marque> » : le nom de la marque, rien d'autre.
export function mesurerClicMarque(marque: string) {
  const w = window as FenetreMesure;
  w.umami?.track("clic-marque", { marque });
  w.goatcounter?.count({ path: `clic-marque/${marque}`, title: marque, event: true });
}

// Un clic sur un bouton Amazon : la page, le produit (ASIN) et l'emplacement du bouton.
export function mesurerClicAffilie(asin: string, emplacement: Emplacement) {
  const w = window as FenetreMesure;
  const page = window.location.pathname;
  w.umami?.track("clic-amazon", { page, asin, emplacement });
  w.goatcounter?.count({ path: `clic-amazon/${emplacement}/${asin}`, title: page, event: true });
}
