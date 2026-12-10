"use client";

import { motion, type HTMLMotionProps } from "framer-motion";

import { useSafeVariants } from "@/components/motion/motion-primitives";
import {
  defaultEnterProps,
  defaultInViewProps,
  fadeIn,
  withDelay,
} from "@/lib/animations";

interface FadeInProps extends HTMLMotionProps<"div"> {
  delay?: number;
  inView?: boolean;
}

export function FadeIn({
  children,
  delay = 0,
  inView = false,
  ...props
}: FadeInProps) {
  const variants = useSafeVariants(fadeIn);

  return (
    <motion.div
      variants={variants}
      {...(inView ? defaultInViewProps : defaultEnterProps)}
      transition={delay > 0 ? withDelay(delay) : undefined}
      {...props}
    >
      {children}
    </motion.div>
  );
}
