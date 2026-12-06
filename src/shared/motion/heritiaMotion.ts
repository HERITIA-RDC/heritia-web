export const heritiaMotion = {
  duration: {
    short: 0.2,
    reveal: 0.52,
    medium: 0.65,
    ambient: 18,
    orbit: 44,
  },
  ease: {
    calm: [0.22, 1, 0.36, 1] as const,
    ambient: "easeInOut" as const,
    linear: "linear" as const,
  },
  reveal: {
    stagger: 0.075,
    distance: 18,
  },
} as const;
