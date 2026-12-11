import { AffiliateButton, BoutonMarque, LienAvisAmazon } from "@/components/AffiliateButton";
import { AmazonDisclosure } from "@/components/AmazonDisclosure";
import { AmazonLivePrice } from "@/components/AmazonLivePrice";
import { PictosProduit } from "@/components/PictosProduit";
import { IllustrationAppareil } from "@/components/IllustrationAppareil";
import { ImageMarque } from "@/components/ImageMarque";
import { ProsCons } from "@/components/ProsCons";
import { lienMarque } from "@/lib/marques";
import { getProduct, specLabel } from "@/lib/products";
import { espacesFines, nomsInsecables } from "@/lib/typo";

// Fiche détaillée d'un produit, appelée par son ASIN : <ProductCard asin="B0..." />
// Le titre (### Nom : rôle) est écrit dans l'article, juste au-dessus. Les intitulés de la fiche (points forts,
// entretien…) sont du texte en gras, pas des titres : ils se répéteraient à l'identique d'une fiche à l'autre.
export function ProductCard({ asin }: { asin: string }) {
  const p = getProduct(asin);
  const marque = p.exemple ? null : lienMarque(p);
  return (
    <section id={p.asin} aria-label={`Fiche : ${p.name}`} className="reveal mb-10 mt-6 scroll-mt-8">
      <div className="grid grid-cols-[minmax(0,1fr)] gap-6 md:grid-cols-[minmax(0,2fr)_minmax(0,3fr)] md:gap-10">
        {p.image ? (
          <ImageMarque
            {...p.image}
            className="m-0 w-full max-w-[26rem]"
            sizes="(min-width: 1088px) 25rem, (min-width: 768px) 38vw, (min-width: 450px) 26rem, calc(100vw - 2rem)"
          />
        ) : (
          <IllustrationAppareil p={p} nom={nomsInsecables(p.name)} marque={p.brand} />
        )}
        <div className="flex flex-col justify-between gap-6">
          <p>
            <strong className="font-semibold">Pour qui&#8239;:</strong> {espacesFines(p.pour)}
          </p>
          <div>
            <AmazonLivePrice asin={p.asin} />
            <AffiliateButton asin={p.asin} emplacement="fiche" exemple={p.exemple} />
            {marque ? (
              <div className="mt-3">
                <BoutonMarque {...marque} />
              </div>
            ) : null}
            {p.exemple ? null : <LienAvisAmazon asin={p.asin} className="mt-2" />}
            <AmazonDisclosure className="mt-3 max-w-[50ch]" />
            {marque ? (
              <p className="mt-2 max-w-[50ch] text-small text-ink-soft">
                Liens affiliés&#8239;: nous touchons une commission si vous achetez via Amazon ou le site de la marque, sans
                surcoût pour vous.
              </p>
            ) : null}
          </div>
        </div>
      </div>

      {/* Pastilles et barre de repère tirées des specs, toutes catégories (à côté du dessin générique ou de l'image officielle de la marque). */}
      <PictosProduit p={p} />

      <div className="mt-8">
        <ProsCons pros={p.pros} cons={p.cons} />
      </div>

      <div className="mt-8 grid gap-8 bg-field px-5 py-6 sm:grid-cols-2 sm:px-8">
        <div>
          <p className="font-semibold">Entretien</p>
          <p className="mt-2">{espacesFines(p.entretien)}</p>
        </div>
        {/* Une litière est elle-même le consommable : pas de bloc « Consommables » pour cette catégorie. */}
        {p.category === "litiere-chat" ? null : (
          <div>
            <p className="font-semibold">Consommables à racheter</p>
            <ul className="mt-2 space-y-1">
              {p.consommables.map((c) => (
                <li key={c}>{espacesFines(c)}</li>
              ))}
            </ul>
          </div>
        )}
        {p.specs.duree ? (
          <div>
            <p className="font-semibold">{specLabel("duree")}</p>
            <p className="mt-2">{espacesFines(p.specs.duree)}</p>
          </div>
        ) : null}
      </div>
      <p className="mt-3 text-small text-ink-soft">Source&#8239;: {espacesFines(p.source)}</p>
    </section>
  );
}
