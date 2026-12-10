"use client";

import { motion, type HTMLMotionProps } from "framer-motion";

import { useSafeVariants } from "@/components/motion/motion-primitives";
import {
  defaultEnterProps,
  defaultInViewProps,
  slideLeft,
  withDelay,
} from "@/lib/animations";

interface SlideLeftProps extends HTMLMotionProps<"div"> {
  delay?: number;
  inView?: boolean;
}

export function SlideLeft({
  children,
  delay = 0,
  inView = false,
  ...props
}: SlideLeftProps) {
  const variants = useSafeVariants(slideLeft);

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
