"use client";

import { useState } from "react";
import { motion } from "framer-motion";

import { PropertyAgentCard } from "@/components/listings/detail/property-agent-card";
import { PropertyAmenities } from "@/components/listings/detail/property-amenities";
import { PropertyDetailHeader } from "@/components/listings/detail/property-detail-header";
import { PropertyHeroBanner } from "@/components/listings/detail/property-hero-banner";
import { PropertyImageGallery } from "@/components/listings/detail/property-image-gallery";
import { PropertyInformation } from "@/components/listings/detail/property-information";
import { PropertyLocationMap } from "@/components/listings/detail/property-location-map";
import { PropertyPricingCard } from "@/components/listings/detail/property-pricing-card";
import { PropertyStatistics } from "@/components/listings/detail/property-statistics";
import { SimilarProperties } from "@/components/listings/detail/similar-properties";
import type { Agent, ListingPerformance, Property } from "@/types";
import { staggerContainerVariants } from "@/lib/motion";

export interface PropertyDetailViewProps {
  property: Property;
  agent: Agent;
  similarProperties: Property[];
  performance: ListingPerformance;
  galleryImages: string[];
}

export function PropertyDetailView({
  property,
  agent,
  similarProperties,
  performance,
  galleryImages,
}: PropertyDetailViewProps) {
  const [activeImageIndex, setActiveImageIndex] = useState(0);
  const activeImage = galleryImages[activeImageIndex] ?? galleryImages[0];

  return (
    <motion.div
      variants={staggerContainerVariants}
      initial="hidden"
      animate="visible"
    >
      <PropertyDetailHeader property={property} />

      <PropertyHeroBanner property={property} image={activeImage} />

      <PropertyImageGallery
        images={galleryImages}
        title={property.title}
        activeIndex={activeImageIndex}
        onSelect={setActiveImageIndex}
      />

      <div className="grid grid-cols-1 gap-4 lg:grid-cols-3">
        <div className="space-y-4 lg:col-span-2">
          <PropertyInformation property={property} />
          <PropertyAmenities amenities={property.amenities} />
          <PropertyStatistics performance={performance} />
          <PropertyLocationMap property={property} />
        </div>

        <div className="space-y-4 lg:sticky lg:top-24 lg:self-start">
          <PropertyPricingCard property={property} />
          <PropertyAgentCard agent={agent} />
          <SimilarProperties properties={similarProperties} />
        </div>
      </div>
    </motion.div>
  );
}
