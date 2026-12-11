import type { Metadata } from "next";
import { StagePage } from "@/components/StagePage";
import { LEGAL } from "@/lib/site";
import Contenu from "../../../content/pages/affiliation.mdx";

export const metadata: Metadata = {
  title: { absolute: "Comment Moustache Malin gagne sa vie" },
  description: "Partenaire Amazon et de quelques marques : ce que cela veut dire, et ce que cela change (rien) pour le prix que vous payez.",
  alternates: { canonical: "/affiliation/" },
};

export default function Page() {
  return (
    <StagePage
      title="Comment Moustache Malin gagne sa vie"
      lead="Le site est gratuit et sans publicité. Il vit des commissions versées par Amazon et par quelques marques partenaires, et voici comment."
      updated={LEGAL.miseAJour}
      stageWord="Transparence"
    >
      <Contenu />
    </StagePage>
  );
}
