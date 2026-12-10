"use client";

import { motion, type HTMLMotionProps } from "framer-motion";

import { useSafeVariants } from "@/components/motion/motion-primitives";
import {
  cardHover,
  defaultEnterProps,
  defaultHoverProps,
  fadeIn,
} from "@/lib/animations";
import { cn } from "@/lib/utils";

interface MotionCardProps extends HTMLMotionProps<"div"> {
  hover?: boolean;
  enter?: boolean;
}

export function MotionCard({
  children,
  className,
  hover = true,
  enter = false,
  ...props
}: MotionCardProps) {
  const hoverVariants = useSafeVariants(cardHover);
  const enterVariants = useSafeVariants(fadeIn);

  if (enter) {
    return (
      <motion.div
        variants={enterVariants}
        {...defaultEnterProps}
        className={className}
        {...props}
      >
        {children}
      </motion.div>
    );
  }

  if (!hover) {
    return (
      <motion.div className={className} {...props}>
        {children}
      </motion.div>
    );
  }

  return (
    <motion.div
      variants={hoverVariants}
      {...defaultHoverProps}
      className={cn("rounded-xl", className)}
      {...props}
    >
      {children}
    </motion.div>
  );
}
