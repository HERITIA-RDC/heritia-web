import { ArrowDown, BookOpenText } from "lucide-react";

import heroImage from "@/assets/images/articles/article3.jpg";
import { SafeImage } from "@/shared/components/media/SafeImage";

export function ArticlesHero() {
  return (
    <section className="overflow-hidden border-b border-slate-200 bg-white">
      <div className="mx-auto grid max-w-7xl items-center gap-10 px-4 py-14 sm:px-6 sm:py-18 lg:grid-cols-[minmax(0,0.9fr)_minmax(28rem,1.1fr)] lg:gap-16 lg:px-8 lg:py-24">
        <div className="max-w-2xl">
          <p className="flex items-center gap-2 text-xs font-bold uppercase tracking-[0.2em] text-emerald-800">
            <BookOpenText className="h-4 w-4" aria-hidden="true" />
            La couche éditoriale de HERITIA
          </p>
          <h1 className="mt-5 text-4xl font-bold tracking-[-0.04em] text-[var(--heritia-blue)] sm:text-5xl lg:text-6xl lg:leading-[1.04]">
            Des récits pour relier la mémoire
          </h1>
          <p className="mt-6 max-w-xl text-base leading-8 text-slate-600 sm:text-lg">
            Histoires, recherches et découvertes deviennent ici des chemins de
            lecture vers les personnes, les territoires, les périodes et les
            traces conservées dans HERITIA.
          </p>
          <a
            href="#articles-content"
            className="mt-8 inline-flex items-center gap-2 text-sm font-bold text-emerald-800 underline decoration-emerald-300 underline-offset-8 hover:text-[var(--heritia-blue)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-600 focus-visible:ring-offset-4"
          >
            Entrer dans les récits
            <ArrowDown className="h-4 w-4" aria-hidden="true" />
          </a>
        </div>

        <figure className="relative mx-auto w-full max-w-2xl lg:mx-0">
          <div className="absolute -inset-5 -z-10 rounded-[2rem] bg-emerald-50" />
          <div className="aspect-[4/3] overflow-hidden rounded-[1.75rem] border border-slate-200 bg-slate-100 sm:aspect-[16/11]">
            <SafeImage
              src={heroImage}
              alt="Portrait graphique de Patrice Lumumba accompagné d’une citation"
              width={736}
              height={920}
              decoding="async"
              className="h-full w-full object-cover object-top"
            />
          </div>
          <figcaption className="mt-4 border-l-2 border-emerald-500 pl-4 text-xs leading-5 text-slate-500">
            Un visuel des archives Articles ouvre la lecture. Les publications
            finales seront toujours accompagnées de leur contexte éditorial.
          </figcaption>
        </figure>
      </div>
    </section>
  );
}
