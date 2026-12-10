import type { Property } from "@/types";
import { formatAddress } from "./format";

export function propertyToSummary(property: Property) {
  return {
    id: property.id,
    title: property.title,
    thumbnail: property.thumbnail,
    listingType: property.listingType,
    price: property.price,
    pricePerMonth: property.pricePerMonth,
    rating: property.rating,
    reviewCount: property.reviewCount,
    beds: property.beds,
    baths: property.baths,
    sqft: property.sqft,
    status: property.status,
    type: property.type,
    addressLine: formatAddress(property.address),
  };
}

export function slugifyPropertyId(id: string): string {
  return id;
}

export function parsePropertyId(param: string): string {
  return param;
}
