import Image from "next/image";
import credits from "../../content/credits.json";
import { getMarque } from "@/lib/marques";
import { espacesFines } from "@/lib/typo";

type Props = {
  src: string; // /marques/<marque>/<fichier>.webp
  alt: string;
  marque: string; // clé de content/marques.json
  width: number;
  height: number;
  sizes?: string;
  className?: string;
};

// Image officielle d'une marque, avec son accord écrit (CLAUDE.md §2 bis). Jamais recadrée ni modifiée : le cadre
// garde le format du fichier (object-contain, coins droits), sur fond blanc comme sur le site de la marque (certains
// visuels ont un fond transparent). Crédit exact de la marque juste dessous. Le build échoue si la marque n'a pas
// d'autorisation, si l'image est rangée dans le dossier d'une autre marque ou si elle manque à credits.json.
export function ImageMarque({ src, alt, marque, width, height, sizes, className = "reveal my-12 max-w-[36rem]" }: Props) {
  const m = getMarque(marque);
  if (!src.startsWith(`/marques/${marque}/`)) throw new Error(`ImageMarque : ${src} n'est pas dans /marques/${marque}/`);
  if (!credits.some((c) => c.fichier === `public${src}`)) throw new Error(`ImageMarque : ${src} manque à content/credits.json`);
  return (
    <figure className={className} data-marque={marque}>
      <Image
        src={src}
        alt={alt}
        width={width}
        height={height}
        loading="lazy"
        quality={80}
        sizes={sizes ?? "(min-width: 640px) 36rem, calc(100vw - 2rem)"}
        className="h-auto w-full bg-white object-contain"
      />
      <figcaption className="mt-2 text-small text-ink-soft">{espacesFines(m.credit)}</figcaption>
    </figure>
  );
}
