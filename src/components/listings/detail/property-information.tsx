"use client";

import { motion } from "framer-motion";
import { Star } from "lucide-react";

import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import type { Property } from "@/types";
import { formatPropertyType } from "@/lib/property-detail-utils";
import { slideUpVariants } from "@/lib/motion";

interface PropertyInformationProps {
  property: Property;
}

export function PropertyInformation({ property }: PropertyInformationProps) {
  const stats = [
    { label: "sq.ft", value: property.sqft.toLocaleString() },
    { label: "Bedrooms", value: String(property.beds) },
    { label: "Bathrooms", value: String(property.baths) },
    { label: "Garage", value: String(property.garage) },
  ];

  return (
    <motion.div variants={slideUpVariants} initial="hidden" animate="visible">
      <Card className="border-0 shadow-card ring-foreground/10">
        <CardHeader className="pb-3">
          <div className="flex items-center justify-between gap-3">
            <CardTitle className="text-md">Property Details</CardTitle>
            <div className="flex items-center gap-1">
              <Star className="size-4 fill-yellow-400 text-yellow-400" />
              <span className="text-sm font-semibold">{property.rating}</span>
              <span className="text-xs text-muted-foreground">
                ({property.reviewCount} reviews)
              </span>
            </div>
          </div>
        </CardHeader>
        <CardContent className="space-y-5">
          <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
            {stats.map((stat) => (
              <div
                key={stat.label}
                className="rounded-xl bg-brand-tag px-3 py-4 text-center"
              >
                <p className="text-xl font-bold">{stat.value}</p>
                <p className="mt-0.5 text-[10px] capitalize text-muted-foreground">
                  {stat.label}
                </p>
              </div>
            ))}
          </div>

          <div>
            <h4 className="mb-2 text-sm font-semibold">About this property</h4>
            <p className="text-sm leading-relaxed text-muted-foreground">
              {property.description}
            </p>
          </div>

          <div className="grid grid-cols-2 gap-3 text-sm sm:grid-cols-4">
            <InfoItem label="Type" value={formatPropertyType(property.type)} />
            <InfoItem
              label="Listing"
              value={property.listingType === "rent" ? "For Rent" : "For Sale"}
            />
            <InfoItem label="Views" value={property.views.toLocaleString()} />
            <InfoItem
              label="Days Listed"
              value={String(property.daysOnMarket)}
            />
          </div>
        </CardContent>
      </Card>
    </motion.div>
  );
}

function InfoItem({ label, value }: { label: string; value: string }) {
  return (
    <div className="rounded-xl border border-brand-border-subtle px-3 py-2.5">
      <p className="text-[10px] text-muted-foreground">{label}</p>
      <p className="mt-0.5 text-sm font-semibold">{value}</p>
    </div>
  );
}
