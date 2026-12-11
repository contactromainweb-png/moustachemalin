import type { Metadata } from "next";
import { Credits, CreditsMarques } from "@/components/Credits";

export const metadata: Metadata = {
  title: "Crédits photos",
  description: "Les photographes dont les images illustrent Moustache Malin, avec la source et la licence de chaque photo.",
  alternates: { canonical: "/credits-photos/" },
};

// Page générée depuis content/credits.json : une nouvelle ligne dans ce fichier ajoute la photo ici.
export default function Page() {
  return (
    <div className="mx-auto max-w-[90rem] px-4 pb-24 pt-10 sm:px-8 lg:pt-20">
      <h1 className="font-display rise max-w-[16ch] text-display">
        Crédits <span className="mot-serif">photos</span>
      </h1>
      <p className="rise mt-6 max-w-[48ch] text-lead" style={{ "--i": 1 } as React.CSSProperties}>
        Merci aux photographes dont les images illustrent le site. Elles viennent de banques d&apos;images libres pour un
        usage commercial (Pexels, Unsplash), sauf les photos personnelles de Romain (lui, Kira et les chats de sa famille)&#8239;; aucune n&apos;est reprise d&apos;Amazon.
        Les visuels de produits PETKIT et Neakasa viennent de ces marques, avec leur accord.
      </p>
      <div className="mt-16">
        <Credits />
      </div>
      <section aria-labelledby="images-de-marques" className="mt-20">
        <h2 id="images-de-marques" className="font-display scroll-mt-20 text-head">
          Images de marques
        </h2>
        <p className="mt-4 max-w-[65ch]">
          Visuels officiels de produits, utilisés avec l&apos;autorisation écrite de chaque marque, sans recadrage ni
          retouche. Ils n&apos;apparaissent que là où nous présentons ces produits.
        </p>
        <CreditsMarques />
      </section>
    </div>
  );
}
