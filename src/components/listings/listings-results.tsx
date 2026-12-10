"use client";

import { AnimatePresence, motion } from "framer-motion";
import { Plus } from "lucide-react";

import { PropertyCard } from "@/components/listings/property-card";
import { PropertyListItem } from "@/components/listings/property-list-item";
import type { Property } from "@/types";
import type { ListingsViewMode } from "@/lib/listings-utils";
import {
  fadeVariants,
  staggerContainerVariants,
  staggerItemUpVariants,
} from "@/lib/motion";

interface ListingsResultsProps {
  properties: Property[];
  view: ListingsViewMode;
}

export function ListingsResults({ properties, view }: ListingsResultsProps) {
  if (properties.length === 0) {
    return (
      <motion.div
        variants={fadeVariants}
        initial="hidden"
        animate="visible"
        className="flex min-h-[280px] flex-col items-center justify-center rounded-2xl border border-dashed border-brand-border bg-card px-6 text-center"
      >
        <p className="text-sm font-semibold">No properties found</p>
        <p className="mt-1 text-xs text-muted-foreground">
          Try adjusting your search or filters.
        </p>
      </motion.div>
    );
  }

  return (
    <AnimatePresence mode="wait">
      {view === "grid" ? (
        <motion.div
          key="grid"
          variants={staggerContainerVariants}
          initial="hidden"
          animate="visible"
          exit="exit"
          className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-3 2xl:grid-cols-4"
        >
          {properties.map((property) => (
            <motion.div key={property.id} variants={staggerItemUpVariants}>
              <PropertyCard property={property} />
            </motion.div>
          ))}
          <LoadMoreCard remaining={Math.max(0, 124 - properties.length)} />
        </motion.div>
      ) : (
        <motion.div
          key="list"
          variants={staggerContainerVariants}
          initial="hidden"
          animate="visible"
          exit="exit"
          className="space-y-4"
        >
          {properties.map((property) => (
            <motion.div key={property.id} variants={staggerItemUpVariants}>
              <PropertyListItem property={property} />
            </motion.div>
          ))}
        </motion.div>
      )}
    </AnimatePresence>
  );
}

function LoadMoreCard({ remaining }: { remaining: number }) {
  if (remaining <= 0) return null;

  return (
    <motion.div variants={staggerItemUpVariants}>
      <button
        type="button"
        className="group flex h-full min-h-[270px] w-full flex-col items-center justify-center rounded-2xl border-2 border-dashed border-brand-border bg-card transition-colors hover:border-brand-accent"
      >
        <div className="mb-2 flex size-10 items-center justify-center rounded-full bg-brand-tag transition-colors group-hover:bg-brand-accent-muted">
          <Plus className="size-4 text-muted-foreground" />
        </div>
        <p className="text-xs font-semibold text-muted-foreground">Load more</p>
        <p className="mt-0.5 text-[10px] text-muted-foreground">
          {remaining} remaining
        </p>
      </button>
    </motion.div>
  );
}
