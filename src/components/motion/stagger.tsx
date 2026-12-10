"use client";

import { motion, type HTMLMotionProps } from "framer-motion";

import { useSafeVariants } from "@/components/motion/motion-primitives";
import {
  defaultEnterProps,
  defaultInViewProps,
  staggerChildren,
  staggerChildrenFast,
  staggerChildrenSlow,
  staggerItem,
  staggerItemLeft,
} from "@/lib/animations";

type StaggerSpeed = "fast" | "default" | "slow";

const STAGGER_MAP = {
  fast: staggerChildrenFast,
  default: staggerChildren,
  slow: staggerChildrenSlow,
} as const;

interface StaggerChildrenProps extends HTMLMotionProps<"div"> {
  speed?: StaggerSpeed;
  inView?: boolean;
}

export function StaggerChildren({
  children,
  speed = "default",
  inView = false,
  ...props
}: StaggerChildrenProps) {
  const variants = useSafeVariants(STAGGER_MAP[speed]);

  return (
    <motion.div
      variants={variants}
      {...(inView ? defaultInViewProps : defaultEnterProps)}
      {...props}
    >
      {children}
    </motion.div>
  );
}

interface StaggerItemProps extends HTMLMotionProps<"div"> {
  direction?: "up" | "left";
}

export function StaggerItem({
  children,
  direction = "up",
  ...props
}: StaggerItemProps) {
  const variants = useSafeVariants(
    direction === "left" ? staggerItemLeft : staggerItem,
  );

  return (
    <motion.div variants={variants} {...props}>
      {children}
    </motion.div>
  );
}
