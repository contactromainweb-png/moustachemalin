import assert from "node:assert/strict";
import { test } from "node:test";
import { lienMarque, toutesLesMarques, verifierMarques, type Marque } from "../src/lib/marques.ts";

const fiches = [
  { slug: "petkit-pura-max-2", brand: "PETKIT" },
  { slug: "neakasa-m1-lite", brand: "Neakasa" },
];
const avec = (liens: Record<string, string>): Record<string, Marque> => ({
  petkit: { nom: "PETKIT", credit: "Image : PETKIT", autorisation: "x", plateforme: "PartnerBoost", liens },
});

test("content/marques.json est valide, avec les crédits exacts demandés par les marques", () => {
  const m = toutesLesMarques();
  assert.equal(m.petkit.credit, "Image : PETKIT");
  assert.equal(m.neakasa.credit, "Image : Neakasa");
});

test("un lien https vers une fiche de la marque est accepté, les autres arrêtent le build", () => {
  assert.doesNotThrow(() => verifierMarques(avec({ "petkit-pura-max-2": "https://exemple.fr/a" }), fiches));
  assert.throws(() => verifierMarques(avec({ "petkit-pura-max-2": "http://exemple.fr/a" }), fiches), /https/);
  assert.throws(() => verifierMarques(avec({ "petkit-pura-max-2": "" }), fiches), /https/);
  assert.throws(() => verifierMarques(avec({ "fiche-inconnue": "https://exemple.fr" }), fiches), /inconnue/);
  assert.throws(() => verifierMarques(avec({ "neakasa-m1-lite": "https://exemple.fr" }), fiches), /n'est pas un produit/);
});

test("sans lien ou sans autorisation : pas de bouton marque", () => {
  assert.equal(lienMarque({ slug: "catlink-ouverte-12l", brand: "CATLINK" }), null);
  assert.equal(lienMarque({ slug: "fiche-sans-lien", brand: "PETKIT" }), null);
});
