"use client";

import { motion } from "framer-motion";

import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import type { PropertyAmenity } from "@/types";
import { staggerContainerVariants, staggerItemVariants } from "@/lib/motion";

interface PropertyAmenitiesProps {
  amenities: PropertyAmenity[];
}

export function PropertyAmenities({ amenities }: PropertyAmenitiesProps) {
  return (
    <Card className="border-0 shadow-card ring-foreground/10">
      <CardHeader className="pb-3">
        <CardTitle className="text-md">Amenities</CardTitle>
      </CardHeader>
      <CardContent>
        <motion.div
          variants={staggerContainerVariants}
          initial="hidden"
          animate="visible"
          className="flex flex-wrap gap-2"
        >
          {amenities.map((amenity) => (
            <motion.span
              key={amenity.id}
              variants={staggerItemVariants}
              className="inline-flex items-center gap-1.5 rounded-pill bg-brand-tag px-3 py-1.5 text-xs text-muted-foreground"
            >
              {amenity.icon && <span>{amenity.icon}</span>}
              {amenity.label}
            </motion.span>
          ))}
        </motion.div>
      </CardContent>
    </Card>
  );
}
