import type { Transition, Variants } from "framer-motion";
import type { MotionIntensity } from "./types";

export const TRANSITION: Transition = {
  ease: [0.22, 1, 0.36, 1],
  duration: 0.5,
};

export const STAGGER = 0.08;

const DISTANCE: Record<MotionIntensity, number> = {
  subtle: 8,
  moderate: 24,
  expressive: 48,
};

const HOVER_LIFT: Record<MotionIntensity, number> = {
  subtle: 0,
  moderate: -4,
  expressive: -8,
};

export function travelDistance(intensity: MotionIntensity): number {
  return DISTANCE[intensity];
}

export function hoverLift(intensity: MotionIntensity): number {
  return HOVER_LIFT[intensity];
}

function d(intensity: MotionIntensity, reduced: boolean): number {
  return reduced ? 0 : DISTANCE[intensity];
}

export function fadeUp(intensity: MotionIntensity = "moderate", reduced = false): Variants {
  const y = d(intensity, reduced);
  return {
    hidden: { opacity: 0, y },
    visible: { opacity: 1, y: 0, transition: TRANSITION },
  };
}

export function fadeIn(intensity: MotionIntensity = "moderate", reduced = false): Variants {
  void intensity;
  return {
    hidden: { opacity: 0 },
    visible: { opacity: 1, transition: reduced ? { duration: 0.2 } : TRANSITION },
  };
}

export function staggerContainer(intensity: MotionIntensity = "moderate", reduced = false): Variants {
  void intensity;
  return {
    hidden: {},
    visible: {
      transition: { staggerChildren: reduced ? 0 : STAGGER },
    },
  };
}

export function slideInLeft(intensity: MotionIntensity = "moderate", reduced = false): Variants {
  const x = -d(intensity, reduced);
  return {
    hidden: { opacity: 0, x },
    visible: { opacity: 1, x: 0, transition: TRANSITION },
  };
}

export function slideInRight(intensity: MotionIntensity = "moderate", reduced = false): Variants {
  const x = d(intensity, reduced);
  return {
    hidden: { opacity: 0, x },
    visible: { opacity: 1, x: 0, transition: TRANSITION },
  };
}

export function scaleOnHover(intensity: MotionIntensity = "moderate", reduced = false): Variants {
  return {
    rest: { scale: 1 },
    hover: reduced
      ? { scale: 1 }
      : { scale: intensity === "expressive" ? 1.05 : 1.03, transition: TRANSITION },
  };
}

export function pageTransition(intensity: MotionIntensity = "moderate", reduced = false): Variants {
  const y = d(intensity, reduced) / 2;
  return {
    initial: { opacity: 0, y },
    animate: { opacity: 1, y: 0, transition: TRANSITION },
    exit: { opacity: 0, y: -y / 2, transition: { duration: 0.2 } },
  };
}

export function cardHover(intensity: MotionIntensity = "moderate", reduced = false): Variants {
  const lift = hoverLift(intensity);
  return {
    rest: { y: 0, rotate: 0 },
    hover: reduced
      ? { y: 0 }
      : {
          y: lift,
          rotate: intensity === "expressive" ? -0.4 : 0,
          transition: TRANSITION,
        },
  };
}
