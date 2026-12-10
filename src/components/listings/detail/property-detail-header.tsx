"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowLeft, Heart, MoreHorizontal } from "lucide-react";
import { useState } from "react";

import { Button } from "@/components/ui/button";
import type { Property } from "@/types";
import { ROUTES } from "@/lib/constants";
import { formatAddress } from "@/lib/format";
import { fadeVariants } from "@/lib/motion";
import { cn } from "@/lib/utils";

interface PropertyDetailHeaderProps {
  property: Property;
}

export function PropertyDetailHeader({ property }: PropertyDetailHeaderProps) {
  const [saved, setSaved] = useState(false);

  return (
    <motion.div
      variants={fadeVariants}
      initial="hidden"
      animate="visible"
      className="mb-5 flex items-start justify-between gap-3"
    >
      <div className="flex min-w-0 items-start gap-3">
        <Button
          variant="outline"
          size="icon-sm"
          className="mt-0.5 shrink-0 rounded-pill"
          asChild
        >
          <Link href={ROUTES.listings} aria-label="Back to listings">
            <ArrowLeft className="size-4" />
          </Link>
        </Button>
        <div className="min-w-0">
          <h1 className="truncate text-xl font-bold tracking-tight sm:text-2xl">
            {property.title}
          </h1>
          <p className="mt-0.5 text-sm text-muted-foreground">
            {formatAddress(property.address)}
          </p>
        </div>
      </div>

      <div className="flex shrink-0 gap-2">
        <Button
          variant="outline"
          size="icon-sm"
          className="rounded-pill"
          onClick={() => setSaved((prev) => !prev)}
          aria-label={saved ? "Remove from favorites" : "Save property"}
        >
          <Heart
            className={cn(
              "size-4",
              saved ? "fill-red-500 text-red-500" : "text-muted-foreground",
            )}
          />
        </Button>
        <Button variant="outline" size="icon-sm" className="rounded-pill">
          <MoreHorizontal className="size-4" />
        </Button>
      </div>
    </motion.div>
  );
}
