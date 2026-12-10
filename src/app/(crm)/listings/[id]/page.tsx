import type { Metadata } from "next";
import { notFound } from "next/navigation";

import { PropertyDetailView } from "@/components/listings/detail/property-detail-view";
import {
  getAgentById,
  getPropertyById,
  getSimilarProperties,
  listingPerformance,
} from "@/data";
import {
  getPropertyGalleryImages,
  getPropertyListingPerformance,
} from "@/lib/property-detail-utils";

interface ListingDetailPageProps {
  params: Promise<{ id: string }>;
}

export async function generateStaticParams() {
  const { properties } = await import("@/data");
  return properties.map((property) => ({ id: property.id }));
}

export async function generateMetadata({
  params,
}: ListingDetailPageProps): Promise<Metadata> {
  const { id } = await params;
  const property = getPropertyById(id);

  if (!property) {
    return { title: "Property Not Found" };
  }

  return {
    title: property.title,
    description: property.description,
  };
}

export default async function ListingDetailPage({
  params,
}: ListingDetailPageProps) {
  const { id } = await params;
  const property = getPropertyById(id);

  if (!property) {
    notFound();
  }

  const agent = getAgentById(property.agentId);
  if (!agent) {
    notFound();
  }

  const galleryImages = getPropertyGalleryImages(property);
  const performance = getPropertyListingPerformance(property, listingPerformance);
  const similarProperties = getSimilarProperties(property.id);

  return (
    <PropertyDetailView
      property={property}
      agent={agent}
      similarProperties={similarProperties}
      performance={performance}
      galleryImages={galleryImages}
    />
  );
}
