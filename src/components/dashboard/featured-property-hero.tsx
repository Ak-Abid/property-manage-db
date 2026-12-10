"use client";

import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import { Calendar } from "lucide-react";

import { Button } from "@/components/ui/button";
import type { Property } from "@/types";
import { ROUTES } from "@/lib/constants";
import { formatAddress, formatCurrency } from "@/lib/format";
import { scaleVariants } from "@/lib/motion";

interface FeaturedPropertyHeroProps {
  property: Property;
}

export function FeaturedPropertyHero({ property }: FeaturedPropertyHeroProps) {
  const image = property.images[0] ?? property.thumbnail;
  const price = property.listingType === "rent"
    ? `${formatCurrency(property.pricePerMonth ?? property.price)}/mo`
    : formatCurrency(property.price, { compact: true });

  return (
    <motion.div
      variants={scaleVariants}
      initial="hidden"
      animate="visible"
      className="relative min-h-[240px] overflow-hidden rounded-2xl"
    >
      <Image
        src={image}
        alt={property.title}
        fill
        priority
        className="object-cover"
        sizes="(max-width: 1024px) 100vw, 50vw"
      />
      <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-black/10 to-transparent" />
      <div className="absolute inset-0 flex flex-col justify-end p-5">
        <span className="text-[10px] font-medium uppercase tracking-widest text-white/80">
          Featured Property
        </span>
        <h3 className="mt-1 text-lg font-bold leading-snug text-white">
          {property.title}
        </h3>
        <p className="mt-0.5 text-xs text-white/70">
          {formatAddress(property.address)} · {price}
        </p>
        <div className="mt-3 flex flex-wrap gap-2">
          <Button
            size="sm"
            className="rounded-pill bg-white text-brand-primary hover:bg-brand-bg"
            asChild
          >
            <Link href={ROUTES.listingDetail(property.id)}>View Listing</Link>
          </Button>
          <Button
            size="sm"
            variant="outline"
            className="rounded-pill border-white/30 bg-white/20 text-white backdrop-blur hover:bg-white/30"
            asChild
          >
            <Link href={ROUTES.appointments}>
              <Calendar className="size-3.5" />
              Book Viewing
            </Link>
          </Button>
        </div>
      </div>
    </motion.div>
  );
}
