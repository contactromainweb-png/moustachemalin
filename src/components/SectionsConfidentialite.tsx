import type { ReactNode } from "react";
import { GOATCOUNTER, UMAMI_ID } from "@/lib/mesure";
import { SITE } from "@/lib/site";

// Sections de la page Confidentialité qui dépendent des outils réellement branchés (variables d'environnement) :
// elles décrivent toujours ce qui tourne vraiment sur le site, ni plus ni moins.
const NEWSLETTER = process.env.NEXT_PUBLIC_NEWSLETTER_URL;

function Section({ titre, children }: { titre: string; children: ReactNode }) {
  return (
    <>
      <h2 className="reveal font-display mb-6 mt-20 max-w-[22ch] text-head">{titre}</h2>
      {children}
    </>
  );
}

const p = "reveal mb-5 max-w-[65ch]";

export function MesureAudience() {
  const outil = UMAMI_ID
    ? { nom: "Umami Cloud", hebergement: "Umami Software, données hébergées dans l'Union européenne" }
    : GOATCOUNTER
      ? { nom: "GoatCounter", hebergement: "GoatCounter (Martin Tournoij, serveurs dans l'Union européenne)" }
      : null;

  return (
    <Section titre="Mesure d'audience">
      {outil ? (
        <>
          <p className={p}>
            Nous utilisons {outil.nom}, un outil de statistiques <strong className="font-semibold">sans cookie</strong> qui
            ne vous suit pas d&apos;un site à l&apos;autre et ne collecte <strong className="font-semibold">aucune donnée
            personnelle</strong>&nbsp;: il ne permet pas de vous identifier. Il compte les pages vues et, quand vous cliquez
            sur un bouton ou un lien vers Amazon, la page, le produit et son emplacement (vers le site d&apos;une marque, seulement le nom de la marque). Ces chiffres nous disent quels
            comparatifs sont utiles. Hébergement&nbsp;: {outil.hebergement}.
          </p>
          {UMAMI_ID ? (
            <>
              {/* Liste à tenir à jour avec chaque umami.track() du code (mesure.ts, CarteProfil, QuizJeu, TestGuide, PlanGuide,
                VraiFaux, FinDeLecture). Le carnet (src/lib/carnet.ts) n'envoie rien : section #carnet du MDX. */}
              <p className={p}>Voici tous les événements envoyés à Umami, avec leurs données, et rien d&apos;autre&nbsp;:</p>
              <ul className="reveal mb-5 max-w-[65ch] list-disc space-y-2 pl-5">
                <li>
                  <strong className="font-semibold">clic-amazon</strong>, quand vous cliquez sur un bouton ou un lien vers
                  Amazon&nbsp;: la page, le code du produit (ASIN) et l&apos;emplacement du bouton (résumé, tableau, fiche,
                  quiz…).
                </li>
                <li>
                  <strong className="font-semibold">clic-marque</strong>, quand vous cliquez sur un bouton «&nbsp;Voir
                  chez&nbsp;» vers le site d&apos;une marque&nbsp;: le nom de la marque, rien d&apos;autre.
                </li>
                <li>
                  <strong className="font-semibold">profil-cree</strong>, quand vous créez le profil de votre chat&nbsp;:
                  seulement le fait qu&apos;un profil a été créé, sans aucune donnée.
                </li>
                <li>
                  <strong className="font-semibold">quiz-termine</strong>, quand vous arrivez au résultat du quiz d&apos;un
                  comparatif&nbsp;: la catégorie du quiz (par exemple «&nbsp;litiere-chat&nbsp;»), sans vos réponses.
                </li>
                <li>
                  <strong className="font-semibold">test-guide</strong>, au premier résultat du test d&apos;un guide&nbsp;: le
                  guide concerné (par exemple «&nbsp;mon-chat-ne-boit-pas&nbsp;»), sans les cases cochées.
                </li>
                <li>
                  <strong className="font-semibold">fin-de-lecture</strong>, quand vous arrivez en bas d&apos;un
                  article&nbsp;: la page et le type d&apos;article.
                </li>
              </ul>
              <p className={p}>
                Le prénom de votre chat n&apos;est jamais envoyé, ni à Umami ni à personne&nbsp;: il reste dans votre
                navigateur. Ces statistiques sont conservées 6&nbsp;mois.
              </p>
            </>
          ) : null}
          <p className={p}>Aucune donnée n&apos;est vendue ni partagée à des fins publicitaires.</p>
        </>
      ) : (
        <p className={p}>
          Aucun outil de mesure d&apos;audience n&apos;est installé pour l&apos;instant. Si nous en ajoutons un, il
          fonctionnera sans cookie et cette page sera mise à jour avant sa mise en service.
        </p>
      )}
    </Section>
  );
}

export function LettreInformation() {
  if (!NEWSLETTER) return null;
  return (
    <Section titre="Lettre d'information">
      <ul className="reveal mb-5 max-w-[65ch] list-disc space-y-2 pl-5">
        <li><strong className="font-semibold">Données collectées&nbsp;:</strong> votre adresse e-mail seulement.</li>
        <li><strong className="font-semibold">Finalité&nbsp;:</strong> l&apos;envoi de la lettre et du cadeau.</li>
        <li><strong className="font-semibold">Base légale&nbsp;:</strong> votre consentement.</li>
        <li><strong className="font-semibold">Prestataire&nbsp;:</strong> Brevo (Sendinblue SAS, France), données hébergées dans l&apos;Union européenne.</li>
        <li><strong className="font-semibold">Durée de conservation&nbsp;:</strong> jusqu&apos;à votre désinscription, et au plus tard 3&nbsp;ans après votre dernier contact avec nous (dernier e-mail ouvert ou cliqué).</li>
        <li>
          <strong className="font-semibold">Désinscription&nbsp;:</strong> par le lien présent dans chaque e-mail, ou en écrivant à{" "}
          <a href={`mailto:${SITE.email}`} className="underline decoration-2 underline-offset-4">{SITE.email}</a>.
        </li>
        <li><strong className="font-semibold">Droits d&apos;accès, de rectification et d&apos;effacement&nbsp;:</strong> à la même adresse.</li>
      </ul>
    </Section>
  );
}
