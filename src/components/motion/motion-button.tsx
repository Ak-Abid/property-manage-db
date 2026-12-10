"use client";

import { motion, type HTMLMotionProps } from "framer-motion";
import type { VariantProps } from "class-variance-authority";

import { useSafeVariants } from "@/components/motion/motion-primitives";
import { buttonVariants } from "@/components/ui/button";
import { buttonHover, defaultHoverProps } from "@/lib/animations";
import { cn } from "@/lib/utils";

interface MotionButtonProps
  extends HTMLMotionProps<"button">,
    VariantProps<typeof buttonVariants> {}

export function MotionButton({
  className,
  variant = "default",
  size = "default",
  children,
  ...props
}: MotionButtonProps) {
  const variants = useSafeVariants(buttonHover);

  return (
    <motion.button
      variants={variants}
      {...defaultHoverProps}
      className={cn(buttonVariants({ variant, size, className }))}
      {...props}
    >
      {children}
    </motion.button>
  );
}
