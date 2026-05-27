import type { Variants } from "framer-motion";

const easeCubic: [number, number, number, number] = [0.22, 1, 0.36, 1];

export const staggerContainer: Variants = {
  initial: {},
  animate: {
    transition: {
      staggerChildren: 0.08,
      delayChildren: 0.1,
    },
  },
};

export const staggerItem: Variants = {
  initial: { opacity: 0, y: 20 },
  animate: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.5,
      ease: easeCubic,
    },
  },
};
