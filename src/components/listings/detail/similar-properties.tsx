"use client";

import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import { Star } from "lucide-react";

import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import type { Property } from "@/types";
import { ROUTES } from "@/lib/constants";
import { formatPropertyPrice } from "@/lib/listings-utils";
import { staggerContainerVariants, staggerItemVariants } from "@/lib/motion";

interface SimilarPropertiesProps {
  properties: Property[];
}

export function SimilarProperties({ properties }: SimilarPropertiesProps) {
  if (properties.length === 0) return null;

  return (
    <motion.div variants={staggerContainerVariants} initial="hidden" animate="visible">
      <Card className="border-0 shadow-card ring-foreground/10">
        <CardHeader className="pb-3">
          <CardTitle className="text-md">Similar Properties</CardTitle>
        </CardHeader>
        <CardContent className="space-y-3">
          {properties.map((property) => (
            <SimilarPropertyItem key={property.id} property={property} />
          ))}
        </CardContent>
      </Card>
    </motion.div>
  );
}

function SimilarPropertyItem({ property }: { property: Property }) {
  const { amount, suffix } = formatPropertyPrice(property);

  return (
    <motion.div variants={staggerItemVariants}>
      <Link
        href={ROUTES.listingDetail(property.id)}
        className="group flex gap-3 rounded-xl p-1 transition-opacity hover:opacity-80"
      >
        <div className="relative size-14 shrink-0 overflow-hidden rounded-xl">
          <Image
            src={property.thumbnail}
            alt={property.title}
            fill
            className="object-cover"
            sizes="56px"
          />
        </div>
        <div className="min-w-0">
          <p className="truncate text-sm font-semibold group-hover:text-brand-accent">
            {property.title}
          </p>
          <p className="text-xs text-muted-foreground">
            {property.address.city} · {amount}
            {suffix}
          </p>
          <div className="mt-0.5 flex items-center gap-1">
            <Star className="size-2.5 fill-yellow-400 text-yellow-400" />
            <span className="text-[10px] text-muted-foreground">
              {property.rating} · {property.beds} bed
            </span>
          </div>
        </div>
      </Link>
    </motion.div>
  );
}
