"use client";

import { motion, type HTMLMotionProps } from "framer-motion";

import { useSafeVariants } from "@/components/motion/motion-primitives";
import {
  defaultEnterProps,
  defaultInViewProps,
  slideUp,
  withDelay,
} from "@/lib/animations";

interface SlideUpProps extends HTMLMotionProps<"div"> {
  delay?: number;
  inView?: boolean;
}

export function SlideUp({
  children,
  delay = 0,
  inView = false,
  ...props
}: SlideUpProps) {
  const variants = useSafeVariants(slideUp);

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
