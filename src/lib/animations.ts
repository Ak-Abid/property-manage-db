import type { Transition, Variants, ViewportOptions } from "framer-motion";

/* ═══════════════════════════════════════════════════════════════════════════
   AUREX LIVING — Animation Utilities
   Production-ready Framer Motion presets synced with globals.css tokens
   ═══════════════════════════════════════════════════════════════════════════ */

/* ── Tokens ──────────────────────────────────────────────────────────────── */

export const duration = {
  instant: 0.1,
  fast: 0.15,
  normal: 0.2,
  slow: 0.3,
  slower: 0.5,
} as const;

export const easing = {
  default: [0.25, 0.1, 0.25, 1] as const,
  out: [0, 0, 0.2, 1] as const,
  inOut: [0.4, 0, 0.2, 1] as const,
  spring: [0.34, 1.56, 0.64, 1] as const,
  apple: [0.25, 0.46, 0.45, 0.94] as const,
};

export const transition = {
  instant: { duration: duration.instant, ease: easing.out } satisfies Transition,
  fast: { duration: duration.fast, ease: easing.out } satisfies Transition,
  default: { duration: duration.normal, ease: easing.out } satisfies Transition,
  smooth: { duration: duration.normal, ease: easing.apple } satisfies Transition,
  slow: { duration: duration.slow, ease: easing.apple } satisfies Transition,
  spring: {
    type: "spring",
    stiffness: 400,
    damping: 30,
  } satisfies Transition,
  springGentle: {
    type: "spring",
    stiffness: 260,
    damping: 24,
  } satisfies Transition,
  springBouncy: {
    type: "spring",
    stiffness: 500,
    damping: 22,
  } satisfies Transition,
} as const;

/** @deprecated Use transition.default */
export const defaultTransition = transition.default;

/* ── Stagger configs ─────────────────────────────────────────────────────── */

export const stagger = {
  fast: { staggerChildren: 0.04, delayChildren: 0.02 },
  default: { staggerChildren: 0.06, delayChildren: 0.04 },
  slow: { staggerChildren: 0.1, delayChildren: 0.06 },
} as const;

export const VIEWPORT: ViewportOptions = {
  once: true,
  margin: "-48px",
  amount: 0.15,
};

export const VIEWPORT_FULL: ViewportOptions = {
  once: true,
  margin: "0px",
  amount: 0.2,
};

/* ── Core animation variants (requested presets) ─────────────────────────── */

/** Fade In */
export const fadeIn: Variants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: transition.default,
  },
  exit: {
    opacity: 0,
    transition: transition.fast,
  },
};

/** Slide Up */
export const slideUp: Variants = {
  hidden: { opacity: 0, y: 16 },
  visible: {
    opacity: 1,
    y: 0,
    transition: transition.smooth,
  },
  exit: {
    opacity: 0,
    y: 12,
    transition: transition.fast,
  },
};

/** Slide Left */
export const slideLeft: Variants = {
  hidden: { opacity: 0, x: -20 },
  visible: {
    opacity: 1,
    x: 0,
    transition: transition.smooth,
  },
  exit: {
    opacity: 0,
    x: -12,
    transition: transition.fast,
  },
};

/** Scale In */
export const scaleIn: Variants = {
  hidden: { opacity: 0, scale: 0.94 },
  visible: {
    opacity: 1,
    scale: 1,
    transition: transition.springGentle,
  },
  exit: {
    opacity: 0,
    scale: 0.96,
    transition: transition.fast,
  },
};

/** Stagger Children (container) */
export const staggerChildren: Variants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: stagger.default,
  },
  exit: {
    opacity: 0,
    transition: transition.fast,
  },
};

export const staggerChildrenSlow: Variants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: stagger.slow,
  },
};

export const staggerChildrenFast: Variants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: stagger.fast,
  },
};

/** Stagger item (child of StaggerChildren) */
export const staggerItem: Variants = {
  hidden: { opacity: 0, y: 12 },
  visible: {
    opacity: 1,
    y: 0,
    transition: transition.smooth,
  },
};

export const staggerItemLeft: Variants = {
  hidden: { opacity: 0, x: -12 },
  visible: {
    opacity: 1,
    x: 0,
    transition: transition.smooth,
  },
};

/** Page Transition */
export const pageTransition: Variants = {
  hidden: { opacity: 0, y: 8 },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      ...transition.smooth,
      when: "beforeChildren",
      staggerChildren: 0.04,
    },
  },
  exit: {
    opacity: 0,
    y: -6,
    transition: transition.fast,
  },
};

/** Card Hover */
export const cardHover: Variants = {
  rest: {
    y: 0,
    scale: 1,
    boxShadow: "var(--shadow-card)",
  },
  hover: {
    y: -3,
    scale: 1.005,
    boxShadow: "var(--shadow-card-hover)",
    transition: transition.fast,
  },
  tap: {
    y: 0,
    scale: 0.995,
    transition: transition.instant,
  },
};

/** Button Hover */
export const buttonHover: Variants = {
  rest: { scale: 1 },
  hover: {
    scale: 1.02,
    transition: transition.fast,
  },
  tap: {
    scale: 0.97,
    transition: transition.instant,
  },
};

/* ── Additional presets ──────────────────────────────────────────────────── */

export const slideDown: Variants = {
  hidden: { opacity: 0, y: -12 },
  visible: { opacity: 1, y: 0, transition: transition.smooth },
};

export const slideRight: Variants = {
  hidden: { opacity: 0, x: 20 },
  visible: { opacity: 1, x: 0, transition: transition.smooth },
};

export const iconButtonHover: Variants = {
  rest: { scale: 1 },
  hover: { scale: 1.06, transition: transition.fast },
  tap: { scale: 0.94, transition: transition.instant },
};

export const navPill: Variants = {
  inactive: {
    backgroundColor: "transparent",
    color: "var(--brand-muted)",
  },
  active: {
    backgroundColor: "var(--brand-primary)",
    color: "var(--brand-white)",
    transition: transition.smooth,
  },
};

export const overlay: Variants = {
  hidden: { opacity: 0 },
  visible: { opacity: 1, transition: transition.default },
  exit: { opacity: 0, transition: transition.fast },
};

export const modal: Variants = {
  hidden: { opacity: 0, scale: 0.96, y: 8 },
  visible: {
    opacity: 1,
    scale: 1,
    y: 0,
    transition: transition.springGentle,
  },
  exit: {
    opacity: 0,
    scale: 0.96,
    y: 8,
    transition: transition.fast,
  },
};

export const drawer: Variants = {
  hidden: { x: "100%" },
  visible: { x: 0, transition: transition.springGentle },
  exit: { x: "100%", transition: transition.smooth },
};

export const listItem: Variants = {
  hidden: { opacity: 0, x: -8 },
  visible: (index: number) => ({
    opacity: 1,
    x: 0,
    transition: { ...transition.smooth, delay: index * 0.05 },
  }),
};

export const activityItem: Variants = {
  hidden: { opacity: 0, x: -8 },
  visible: (index: number) => ({
    opacity: 1,
    x: 0,
    transition: {
      duration: duration.slow,
      ease: easing.apple,
      delay: index * 0.05,
    },
  }),
};

export const barGrow: Variants = {
  hidden: { scaleY: 0, originY: 1 },
  visible: (index: number) => ({
    scaleY: 1,
    transition: {
      duration: duration.slow,
      ease: easing.apple,
      delay: index * 0.03,
    },
  }),
};

export const counter: Variants = {
  hidden: { opacity: 0, y: 4 },
  visible: { opacity: 1, y: 0, transition: transition.smooth },
};

/* ── Backward-compatible aliases (legacy motion.ts names) ────────────────── */

export const pageVariants = pageTransition;
export const fadeVariants = fadeIn;
export const fadeInVariants = fadeIn;
export const slideUpVariants = slideUp;
export const slideDownVariants = slideDown;
export const slideInLeftVariants = slideLeft;
export const slideInRightVariants = slideRight;
export const scaleVariants = scaleIn;
export const staggerContainerVariants = staggerChildren;
export const staggerContainerSlowVariants = staggerChildrenSlow;
export const staggerItemVariants = staggerItemLeft;
export const staggerItemUpVariants = staggerItem;
export const cardHoverVariants = cardHover;
export const buttonTapVariants = buttonHover;
export const iconButtonVariants = iconButtonHover;
export const navPillVariants = navPill;
export const overlayVariants = overlay;
export const modalVariants = modal;
export const drawerVariants = drawer;
export const listItemVariants = listItem;
export const activityItemVariants = activityItem;
export const barGrowVariants = barGrow;
export const counterVariants = counter;

/* ── Helpers ─────────────────────────────────────────────────────────────── */

export type AnimationPreset =
  | "fadeIn"
  | "slideUp"
  | "slideLeft"
  | "scaleIn"
  | "staggerChildren"
  | "pageTransition"
  | "cardHover"
  | "buttonHover";

export const animationPresets = {
  fadeIn,
  slideUp,
  slideLeft,
  scaleIn,
  staggerChildren,
  staggerChildrenSlow,
  staggerChildrenFast,
  staggerItem,
  staggerItemLeft,
  pageTransition,
  cardHover,
  buttonHover,
  slideDown,
  slideRight,
  iconButtonHover,
  navPill,
  overlay,
  modal,
  drawer,
  listItem,
  activityItem,
  barGrow,
  counter,
} as const;

/** @deprecated Use animationPresets */
export const motionPresets = {
  duration,
  easing,
  transition,
  page: pageTransition,
  fade: fadeIn,
  slideUp,
  slideDown,
  slideInLeft: slideLeft,
  slideInRight: slideRight,
  scale: scaleIn,
  staggerContainer: staggerChildren,
  staggerContainerSlow: staggerChildrenSlow,
  staggerItem: staggerItemLeft,
  staggerItemUp: staggerItem,
  cardHover,
  buttonTap: buttonHover,
  iconButton: iconButtonHover,
  navPill,
  overlay,
  modal,
  drawer,
  listItem,
  activityItem,
  barGrow,
  counter,
} as const;

export function withDelay(delay: number, base = transition.smooth): Transition {
  return { ...base, delay };
}

export function reducedMotionVariants(fallback: Variants = fadeIn): Variants {
  return {
    hidden: fallback.hidden ?? { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { duration: 0.01 },
    },
    exit: { opacity: 0, transition: { duration: 0.01 } },
  };
}

export const defaultEnterProps = {
  initial: "hidden" as const,
  animate: "visible" as const,
  exit: "exit" as const,
};

export const defaultHoverProps = {
  initial: "rest" as const,
  whileHover: "hover" as const,
  whileTap: "tap" as const,
};

export const defaultInViewProps = {
  initial: "hidden" as const,
  whileInView: "visible" as const,
  viewport: VIEWPORT,
};
