"use client";

import { motion, type HTMLMotionProps } from "framer-motion";

import { useSafeVariants } from "@/components/motion/motion-primitives";
import {
  defaultEnterProps,
  defaultInViewProps,
  scaleIn,
  withDelay,
} from "@/lib/animations";

interface ScaleInProps extends HTMLMotionProps<"div"> {
  delay?: number;
  inView?: boolean;
}

export function ScaleIn({
  children,
  delay = 0,
  inView = false,
  ...props
}: ScaleInProps) {
  const variants = useSafeVariants(scaleIn);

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
