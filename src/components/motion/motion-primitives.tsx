"use client";

import type { Variants } from "framer-motion";
import { useReducedMotion } from "framer-motion";

import {
  defaultEnterProps,
  defaultHoverProps,
  defaultInViewProps,
  reducedMotionVariants,
} from "@/lib/animations";

export function useSafeVariants(variants: Variants): Variants {
  const prefersReducedMotion = useReducedMotion();
  return prefersReducedMotion ? reducedMotionVariants(variants) : variants;
}

export { defaultEnterProps, defaultHoverProps, defaultInViewProps };
