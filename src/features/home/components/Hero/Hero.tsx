import { AnimatePresence, motion, useIsPresent, useReducedMotion } from "framer-motion";
import { ArrowRight } from "lucide-react";
import { useCallback, useEffect, useRef, useState } from "react";

import { SafeImage } from "@/shared/components/media/SafeImage";

import {
  HERO_STORY_ROTATION_MS,
  heroStories,
  type HeroStory,
} from "./hero-images";
import {
  heroCompositions,
} from "./hero-compositions";

interface HeroProps {
  onExplore?: () => void;
  onDiscover?: () => void;
}

const imagePreloads = new Map<string, Promise<void>>();

function preloadImage(src: string): Promise<void> {
  const cached = imagePreloads.get(src);
  if (cached) return cached;

  const preload = new Promise<void>((resolve, reject) => {
    const image = new Image();
    image.onload = () => {
      if (image.decode) {
        image.decode().then(resolve, reject);
      } else {
        resolve();
      }
    };
    image.onerror = () => reject(new Error(`Hero image unavailable: ${src}`));
    image.src = src;
  });
  imagePreloads.set(src, preload);
  void preload.catch(() => imagePreloads.delete(src));
  return preload;
}

function preloadStoryImages(story: HeroStory): Promise<void[]> {
  return Promise.all(story.images.map(({ src }) => preloadImage(src)));
}

function StoryComposition({ story, reduceMotion }: { story: HeroStory; reduceMotion: boolean }) {
  const isPresent = useIsPresent();
  const composition = heroCompositions[story.id];

  return (
    <motion.div
      className="absolute inset-0"
      style={{ zIndex: isPresent ? 1 : 0 }}
      initial={reduceMotion ? false : { opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: reduceMotion ? 0 : 1, ease: "easeInOut" }}
    >
      {story.images.map((image, index) => {
        const slot = composition.slots[index];
        return (
          <figure
            key={`${story.id}-${image.src}`}
            className={`absolute m-0 overflow-hidden rounded-[1.35rem] border-0 bg-transparent p-0 shadow-none ring-0 ${slot.position}`}
          >
            <SafeImage
              src={image.src}
              alt={image.alt}
              loading="eager"
              decoding="async"
              className={`block h-full w-full m-0 border-0 p-0 object-cover ${slot.objectPosition ?? "object-center"}`}
            />
          </figure>
        );
      })}
    </motion.div>
  );
}

export function Hero({ onExplore, onDiscover }: HeroProps) {
  const reduceMotion = Boolean(useReducedMotion());
  const sectionRef = useRef<HTMLElement>(null);
  const [isVisible, setIsVisible] = useState(true);
  const [activeStory, setActiveStory] = useState(0);
  const [paused, setPaused] = useState(false);
  const advancing = useRef(false);
  const mounted = useRef(false);
  const story = heroStories[activeStory] ?? heroStories[0];

  useEffect(() => {
    mounted.current = true;
    return () => { mounted.current = false; };
  }, []);

  useEffect(() => {
    const element = sectionRef.current;
    if (!element || typeof IntersectionObserver === "undefined") return;
    const observer = new IntersectionObserver(
      ([entry]) => setIsVisible(entry.isIntersecting),
      { threshold: 0.1 },
    );
    observer.observe(element);
    return () => observer.disconnect();
  }, []);

  const advanceStory = useCallback(async () => {
    if (advancing.current) return;
    advancing.current = true;
    const next = (activeStory + 1) % heroStories.length;
    try {
      await preloadStoryImages(heroStories[next]);
      if (mounted.current) setActiveStory(next);
    } catch {
      // Keep the current, complete composition until the next attempt succeeds.
    } finally {
      advancing.current = false;
    }
  }, [activeStory]);

  useEffect(() => {
    if (paused || reduceMotion || !isVisible) return;
    const timer = window.setTimeout(() => { void advanceStory(); }, HERO_STORY_ROTATION_MS);
    return () => window.clearTimeout(timer);
  }, [advanceStory, paused, reduceMotion, isVisible]);

  useEffect(() => {
    if (reduceMotion || !isVisible) return;
    void preloadStoryImages(heroStories[(activeStory + 1) % heroStories.length]).catch(() => undefined);
  }, [activeStory, reduceMotion, isVisible]);

  return (
    <section ref={sectionRef} data-scroll-reveal="off" className="relative overflow-hidden border-b border-slate-200/80 bg-white text-[var(--heritia-blue)]">
      {!reduceMotion && (
        <button
          type="button"
          onClick={() => setPaused((current) => !current)}
          aria-label={paused ? "Reprendre le défilement du hero" : "Mettre le hero en pause"}
          aria-pressed={paused}
          className="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-4 focus:z-50 focus:rounded-lg focus:bg-white focus:px-4 focus:py-2 focus:text-sm focus:font-medium focus:text-[var(--heritia-blue)] focus:outline-2 focus:outline-offset-2 focus:outline-[var(--heritia-green)]"
        >
          {paused ? "Reprendre le défilement" : "Mettre le défilement en pause"}
        </button>
      )}
      <button
        type="button"
        onClick={() => { void advanceStory(); }}
        aria-label="Afficher le récit suivant"
        className="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-4 focus:z-50 focus:rounded-lg focus:bg-white focus:px-4 focus:py-2 focus:text-sm focus:font-medium focus:text-[var(--heritia-blue)] focus:outline-2 focus:outline-offset-2 focus:outline-[var(--heritia-green)]"
      >
        Afficher le récit suivant
      </button>
      <div className="relative mx-auto grid max-w-7xl items-center gap-7 px-4 pb-10 pt-8 sm:px-6 sm:pb-12 sm:pt-10 lg:min-h-[650px] lg:grid-cols-[0.91fr_1.09fr] lg:gap-12 lg:px-8 lg:py-14">
        <div className="relative z-20 mx-auto w-full max-w-[34rem] text-center lg:mx-0 lg:text-left">
          <div className="min-h-[260px] sm:min-h-[250px] lg:min-h-[330px]">
              <div className="flex items-center justify-center gap-3 text-sm font-medium text-emerald-800 lg:justify-start">
                <span className="h-px w-6 bg-emerald-700" aria-hidden="true" />
                {story.eyebrow}
              </div>

              <h1 className="mt-5 text-[2rem] font-medium leading-[1.12] tracking-[-0.02em] text-[var(--heritia-blue)] sm:text-[2.5rem] xl:text-[3rem]">
                {story.title}
              </h1>

              <p className="mx-auto mt-5 max-w-[31rem] text-sm leading-6 text-slate-600 sm:text-[15px] sm:leading-7 lg:mx-0">
                {story.description}
              </p>
          </div>

          <div className="mt-7 flex flex-col justify-center gap-3 sm:flex-row lg:justify-start">
            <button
              type="button"
              onClick={onExplore}
              className="inline-flex h-12 items-center justify-center gap-2 rounded-lg bg-emerald-800 px-6 text-sm font-medium text-white transition-colors hover:bg-emerald-900 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-600 focus-visible:ring-offset-2 focus-visible:ring-offset-white"
            >
              Explorer maintenant
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </button>

            <button
              type="button"
              onClick={onDiscover}
              className="inline-flex h-12 items-center justify-center rounded-lg border border-slate-300 bg-white px-6 text-sm font-medium text-slate-900 transition-colors hover:bg-slate-50 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-600 focus-visible:ring-offset-2 focus-visible:ring-offset-white"
            >
              Découvrir HERITIA
            </button>
          </div>

        </div>

        <div className="relative mx-auto h-[390px] w-full max-w-[42rem] sm:h-[490px] lg:h-[560px]" aria-label={`Galerie : ${story.eyebrow}`}>
          <AnimatePresence mode="sync" initial={false}>
            <StoryComposition key={story.id} story={story} reduceMotion={reduceMotion} />
          </AnimatePresence>
        </div>
      </div>
    </section>
  );
}
