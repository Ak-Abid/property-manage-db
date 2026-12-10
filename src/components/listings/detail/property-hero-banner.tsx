"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { MapPin, Star } from "lucide-react";

import { StatusBadge } from "@/components/dashboard/status-badge";
import type { Property } from "@/types";
import { formatAddress } from "@/lib/format";
import { formatPropertyPrice } from "@/lib/listings-utils";
import { formatPropertyType } from "@/lib/property-detail-utils";
import { slideUpVariants } from "@/lib/motion";
import { cn } from "@/lib/utils";

interface PropertyHeroBannerProps {
  property: Property;
  image: string;
}

export function PropertyHeroBanner({ property, image }: PropertyHeroBannerProps) {
  const { amount, suffix } = formatPropertyPrice(property);

  return (
    <motion.section
      variants={slideUpVariants}
      initial="hidden"
      animate="visible"
      className="relative mb-4 min-h-[220px] overflow-hidden rounded-2xl sm:min-h-[300px]"
    >
      <Image
        src={image}
        alt={property.title}
        fill
        priority
        className="object-cover"
        sizes="(max-width: 1024px) 100vw, 70vw"
      />
      <div className="absolute inset-0 bg-gradient-to-r from-black/75 via-black/45 to-black/20" />
      <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-transparent to-transparent" />

      <div className="relative flex h-full min-h-[220px] flex-col justify-between p-5 sm:min-h-[300px] sm:p-6">
        <div className="flex flex-wrap gap-2">
          <span
            className={cn(
              "rounded-pill px-2.5 py-1 text-[10px] font-medium",
              property.listingType === "sale"
                ? "bg-brand-primary text-white"
                : "bg-white/95 text-brand-primary",
            )}
          >
            • For {property.listingType === "sale" ? "Sale" : "Rent"}
          </span>
          {property.featured && (
            <span className="rounded-pill bg-white/95 px-2.5 py-1 text-[10px] font-medium text-brand-primary">
              Featured
            </span>
          )}
          <StatusBadge status={property.status} />
        </div>

        <div className="space-y-3">
          <div>
            <p className="text-[10px] font-medium uppercase tracking-widest text-white/70">
              {formatPropertyType(property.type)} · {property.beds} Bed ·{" "}
              {property.baths} Bath
            </p>
            <h2 className="mt-1 max-w-2xl text-2xl font-bold leading-tight text-white sm:text-3xl">
              {property.title}
            </h2>
            <p className="mt-2 flex items-center gap-1.5 text-sm text-white/80">
              <MapPin className="size-3.5 shrink-0" />
              {formatAddress(property.address)}
            </p>
          </div>

          <div className="flex flex-wrap items-end justify-between gap-4">
            <div className="flex items-center gap-1.5">
              <Star className="size-4 fill-yellow-400 text-yellow-400" />
              <span className="text-sm font-semibold text-white">
                {property.rating}
              </span>
              <span className="text-xs text-white/70">
                ({property.reviewCount} reviews)
              </span>
            </div>
            <div className="text-right">
              <p className="text-2xl font-bold text-white sm:text-3xl">{amount}</p>
              {suffix && <p className="text-sm text-white/70">{suffix}</p>}
            </div>
          </div>
        </div>
      </div>
    </motion.section>
  );
}
