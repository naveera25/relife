import type { HTMLMotionProps } from "framer-motion";

export const buttonSpring = {
  type: "spring" as const,
  stiffness: 440,
  damping: 24,
};

export const primaryButtonMotion: Pick<
  HTMLMotionProps<"button">,
  "whileHover" | "whileTap" | "transition"
> = {
  whileHover: { scale: 1.03, y: -2 },
  whileTap: { scale: 0.96, y: 0 },
  transition: buttonSpring,
};

export const subtleButtonMotion: Pick<
  HTMLMotionProps<"button">,
  "whileHover" | "whileTap" | "transition"
> = {
  whileHover: { scale: 1.025, y: -1 },
  whileTap: { scale: 0.97, y: 0 },
  transition: buttonSpring,
};

export const iconButtonMotion: Pick<
  HTMLMotionProps<"button">,
  "whileHover" | "whileTap" | "transition"
> = {
  whileHover: { scale: 1.08, rotate: 4 },
  whileTap: { scale: 0.92, rotate: 0 },
  transition: buttonSpring,
};
