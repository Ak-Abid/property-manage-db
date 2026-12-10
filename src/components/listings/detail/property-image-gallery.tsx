"use client";

import Image from "next/image";
import { motion } from "framer-motion";

import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { cn } from "@/lib/utils";
import { slideUpVariants, staggerContainerVariants, staggerItemVariants } from "@/lib/motion";

interface PropertyImageGalleryProps {
  images: string[];
  title: string;
  activeIndex: number;
  onSelect: (index: number) => void;
}

export function PropertyImageGallery({
  images,
  title,
  activeIndex,
  onSelect,
}: PropertyImageGalleryProps) {
  const visibleThumbnails = images.slice(0, 5);
  const remainingCount = Math.max(0, images.length - visibleThumbnails.length);

  return (
    <motion.div variants={slideUpVariants} initial="hidden" animate="visible">
      <Card className="mb-4 border-0 shadow-card ring-foreground/10">
        <CardHeader className="pb-3">
          <CardTitle className="text-md">Image Gallery</CardTitle>
        </CardHeader>
        <CardContent>
          <motion.div
            variants={staggerContainerVariants}
            initial="hidden"
            animate="visible"
            className="grid grid-cols-3 gap-2 sm:grid-cols-5"
          >
            {visibleThumbnails.map((image, index) => {
              const isActive = index === activeIndex;
              const isLast =
                index === visibleThumbnails.length - 1 && remainingCount > 0;

              return (
                <motion.button
                  key={`${image}-${index}`}
                  type="button"
                  variants={staggerItemVariants}
                  onClick={() => onSelect(index)}
                  className={cn(
                    "relative aspect-[4/3] overflow-hidden rounded-xl transition-all",
                    isActive
                      ? "ring-2 ring-brand-primary ring-offset-2 ring-offset-background"
                      : "opacity-75 hover:opacity-100",
                  )}
                >
                  <Image
                    src={image}
                    alt={`${title} thumbnail ${index + 1}`}
                    fill
                    className="object-cover"
                    sizes="120px"
                  />
                  {isLast && (
                    <div className="absolute inset-0 flex items-center justify-center bg-black/55">
                      <span className="text-sm font-bold text-white">
                        +{remainingCount}
                      </span>
                    </div>
                  )}
                </motion.button>
              );
            })}
          </motion.div>
        </CardContent>
      </Card>
    </motion.div>
  );
}
