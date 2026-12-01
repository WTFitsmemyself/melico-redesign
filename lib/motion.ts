/** One motion language: shared easing + duration scale. */
export const EASE = [0.22, 1, 0.36, 1] as const;
export const DUR = { 1: 0.14, 2: 0.24, 3: 0.42, 4: 0.72 } as const;

export const spring = { type: "spring", stiffness: 420, damping: 34, mass: 0.8 } as const;

export const fadeUp = {
  hidden: { opacity: 0, y: 16 },
  show: { opacity: 1, y: 0, transition: { duration: DUR[4], ease: EASE } },
};

export const stagger = (gap = 0.06) => ({
  hidden: {},
  show: { transition: { staggerChildren: gap } },
});
