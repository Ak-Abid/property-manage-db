"use client";

import { motion, type HTMLMotionProps } from "framer-motion";

import { useSafeVariants } from "@/components/motion/motion-primitives";
import { defaultEnterProps, pageTransition } from "@/lib/animations";

interface PageTransitionProps extends HTMLMotionProps<"div"> {}

export function PageTransition({ children, ...props }: PageTransitionProps) {
  const variants = useSafeVariants(pageTransition);

  return (
    <motion.div variants={variants} {...defaultEnterProps} {...props}>
      {children}
    </motion.div>
  );
}
