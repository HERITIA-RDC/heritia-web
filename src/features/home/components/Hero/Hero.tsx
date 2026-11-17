import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { ArrowRight, Pause, Play } from "lucide-react";
import { useEffect, useState } from "react";

import { SafeImage } from "@/shared/components/media/SafeImage";

import {
  HERO_STORY_ROTATION_MS,
  heroStories,
  type HeroStoryImage,
} from "./hero-images";

interface HeroProps {
  onExplore?: () => void;
  onDiscover?: () => void;
}

const imageSlots = [
  "left-[1%] top-[4%] z-20 h-[47%] w-[53%] sm:left-[3%] sm:h-[48%] sm:w-[52%]",
  "right-[20%] top-[9%] z-10 h-[28%] w-[24%] sm:right-[21%] sm:h-[30%] sm:w-[23%]",
  "right-[1%] top-[2%] z-20 h-[39%] w-[18%] sm:right-[2%] sm:w-[17%]",
  "bottom-[5%] left-[2%] z-10 h-[37%] w-[43%] sm:bottom-[4%] sm:left-[0%] sm:h-[39%] sm:w-[45%]",
  "bottom-[0%] right-[0%] z-30 h-[52%] w-[53%] sm:right-[2%] sm:h-[53%] sm:w-[51%]",
] as const;

function StoryImage({
  image,
  index,
  reduceMotion,
}: {
  image: HeroStoryImage;
  index: number;
  reduceMotion: boolean;
}) {
  return (
    <motion.figure
      className={`absolute overflow-hidden rounded-[1.35rem] border border-white/40 bg-slate-100 shadow-[0_20px_48px_-30px_rgba(6,78,59,0.46)] ring-1 ring-emerald-950/5 ${imageSlots[index]}`}
      initial={reduceMotion ? { opacity: 0 } : {
        opacity: 0,
        y: 30,
        scale: 0.82,
        rotate: index % 2 === 0 ? -2.5 : 2.5,
        filter: "blur(12px)",
        clipPath: "inset(18% 14% 18% 14% round 42%)",
      }}
      animate={{
        opacity: 1,
        y: 0,
        scale: 1,
        rotate: 0,
        filter: "blur(0px)",
        clipPath: "inset(0% 0% 0% 0% round 1.35rem)",
      }}
      exit={reduceMotion ? { opacity: 0 } : {
        opacity: 0,
        y: -22,
        scale: 1.06,
        filter: "blur(10px)",
        clipPath: "inset(12% 10% 12% 10% round 38%)",
      }}
      transition={reduceMotion ? { duration: 0.15 } : {
        duration: 0.82,
        delay: index * 0.07,
        ease: [0.22, 1, 0.36, 1],
      }}
    >
      <SafeImage
        src={image.src}
        alt={image.alt}
        loading={index === 0 ? "eager" : "lazy"}
        decoding="async"
        className="h-full w-full object-cover transition-transform duration-700 hover:scale-[1.03] motion-reduce:transition-none"
      />
    </motion.figure>
  );
}

export function Hero({ onExplore, onDiscover }: HeroProps) {
  const reduceMotion = Boolean(useReducedMotion());
  const [activeStory, setActiveStory] = useState(0);
  const [paused, setPaused] = useState(false);
  const story = heroStories[activeStory] ?? heroStories[0];

  useEffect(() => {
    if (paused) return;
    const timer = window.setTimeout(() => {
      setActiveStory((current) => (current + 1) % heroStories.length);
    }, HERO_STORY_ROTATION_MS);
    return () => window.clearTimeout(timer);
  }, [activeStory, paused]);

  return (
    <section className="relative overflow-hidden border-b border-emerald-950/8 bg-[#fbfcf9] text-slate-950">
      <div className="relative mx-auto grid max-w-7xl items-center gap-7 px-4 pb-10 pt-8 sm:px-6 sm:pb-12 sm:pt-10 lg:min-h-[650px] lg:grid-cols-[0.91fr_1.09fr] lg:gap-12 lg:px-8 lg:py-14">
        <div className="relative z-20 mx-auto w-full max-w-[34rem] text-center lg:mx-0 lg:text-left">
          <AnimatePresence mode="wait">
            <motion.div
              key={story.id}
              className="lg:min-h-[330px]"
              initial={reduceMotion ? { opacity: 0 } : {
                opacity: 0,
                y: 24,
                scale: 0.965,
                filter: "blur(10px)",
                clipPath: "inset(14% 0% 10% 0% round 2rem)",
              }}
              animate={{
                opacity: 1,
                y: 0,
                scale: 1,
                filter: "blur(0px)",
                clipPath: "inset(0% 0% 0% 0% round 0rem)",
              }}
              exit={reduceMotion ? { opacity: 0 } : {
                opacity: 0,
                y: -18,
                scale: 1.015,
                filter: "blur(8px)",
              }}
              transition={reduceMotion ? { duration: 0.15 } : {
                duration: 0.72,
                ease: [0.22, 1, 0.36, 1],
              }}
            >
              <div className="flex items-center justify-center gap-3 text-[10px] font-bold uppercase tracking-[0.22em] text-emerald-800 lg:justify-start">
                <span className="h-px w-8 bg-emerald-700" aria-hidden="true" />
                {story.eyebrow}
              </div>

              <h1 className="mt-5 text-[2rem] font-bold leading-[1.08] tracking-[-0.04em] text-emerald-950 sm:text-[2.55rem] xl:text-[3.15rem]">
                {story.title}
              </h1>

              <p className="mx-auto mt-5 max-w-[31rem] text-sm leading-6 text-slate-600 sm:text-[15px] sm:leading-7 lg:mx-0">
                {story.description}
              </p>
            </motion.div>
          </AnimatePresence>

          <div className="mt-7 flex flex-col justify-center gap-3 sm:flex-row lg:justify-start">
            <button
              type="button"
              onClick={onExplore}
              className="inline-flex h-12 items-center justify-center gap-2 rounded-full bg-emerald-800 px-6 text-sm font-semibold text-white shadow-[0_12px_30px_-16px_rgba(6,95,70,0.9)] transition-all hover:-translate-y-0.5 hover:bg-emerald-900 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-600 focus-visible:ring-offset-2 focus-visible:ring-offset-white motion-reduce:transform-none motion-reduce:transition-none"
            >
              Explorer maintenant
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </button>

            <button
              type="button"
              onClick={onDiscover}
              className="inline-flex h-12 items-center justify-center rounded-full border border-emerald-900/20 bg-white px-6 text-sm font-semibold text-emerald-950 transition-all hover:-translate-y-0.5 hover:border-emerald-700 hover:bg-emerald-50 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-600 focus-visible:ring-offset-2 focus-visible:ring-offset-white motion-reduce:transform-none motion-reduce:transition-none"
            >
              Découvrir HERITIA
            </button>
          </div>

          <div className="mt-7 flex items-center justify-center gap-2 lg:justify-start" aria-label="Choisir un récit du hero">
            {heroStories.map((item, index) => {
              const active = index === activeStory;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => setActiveStory(index)}
                  aria-label={`Afficher : ${item.eyebrow}`}
                  aria-current={active ? "true" : undefined}
                  className={`relative h-2.5 overflow-hidden rounded-full transition-[width,background-color] duration-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-600 focus-visible:ring-offset-2 ${
                    active ? "w-14 bg-emerald-200" : "w-2.5 bg-slate-300 hover:bg-emerald-400"
                  }`}
                >
                  {active ? (
                    <motion.span
                      key={`${story.id}-${paused}`}
                      className="absolute inset-y-0 left-0 w-full origin-left rounded-full bg-emerald-700"
                      initial={{ scaleX: 0 }}
                      animate={{ scaleX: 1 }}
                      transition={{ duration: paused || reduceMotion ? 0 : HERO_STORY_ROTATION_MS / 1000, ease: "linear" }}
                    />
                  ) : null}
                </button>
              );
            })}
            <button
              type="button"
              onClick={() => setPaused((current) => !current)}
              className="ml-2 grid size-8 place-items-center rounded-full border border-emerald-900/15 bg-white text-emerald-800 transition-colors hover:bg-emerald-50 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-600"
              aria-label={paused ? "Reprendre le défilement du hero" : "Mettre le hero en pause"}
            >
              {paused ? <Play className="size-3.5" fill="currentColor" aria-hidden="true" /> : <Pause className="size-3.5" fill="currentColor" aria-hidden="true" />}
            </button>
          </div>
        </div>

        <div className="relative mx-auto h-[390px] w-full max-w-[42rem] sm:h-[490px] lg:h-[560px]" aria-label={`Galerie : ${story.eyebrow}`}>
          <div className="absolute inset-[7%] rounded-[2.75rem] border border-emerald-900/8 bg-[#eef3ec]" aria-hidden="true" />
          <div className="absolute bottom-[4%] left-[8%] size-24 rounded-full border border-amber-500/35" aria-hidden="true" />
          <div className="absolute right-[9%] top-[3%] size-16 rounded-full bg-amber-400" aria-hidden="true" />

          <AnimatePresence mode="wait">
            <motion.div
              key={story.id}
              className="absolute inset-0"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0, scale: reduceMotion ? 1 : 1.015 }}
              transition={{ duration: reduceMotion ? 0.15 : 0.55, ease: [0.22, 1, 0.36, 1] }}
            >
              {story.images.map((image, index) => (
                <StoryImage
                  key={`${story.id}-${image.src}`}
                  image={image}
                  index={index}
                  reduceMotion={reduceMotion}
                />
              ))}
            </motion.div>
          </AnimatePresence>
        </div>
      </div>
    </section>
  );
}
