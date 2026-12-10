import type { ListingPerformance, Property } from "@/types";

const GALLERY_FALLBACK_IMAGES = [
  "https://images.unsplash.com/photo-1567767292278-a4f21aa2d36e?w=500&q=80",
  "https://images.unsplash.com/photo-1556909114-f6e7ad7d3136?w=500&q=80",
  "https://images.unsplash.com/photo-1484154218962-a197022b5858?w=500&q=80",
  "https://images.unsplash.com/photo-1552321554-5fefe8c9ef14?w=500&q=80",
  "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?w=500&q=80",
  "https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?w=500&q=80",
];

export function getPropertyGalleryImages(property: Property): string[] {
  const images = [...new Set([property.thumbnail, ...property.images])];
  let index = 0;

  while (images.length < 9) {
    images.push(GALLERY_FALLBACK_IMAGES[index % GALLERY_FALLBACK_IMAGES.length]);
    index += 1;
  }

  return images;
}

function generateDailyViews(totalViews: number): number[] {
  const days = 30;
  const weights = Array.from({ length: days }, (_, i) => 0.6 + (i / days) * 0.8);
  const weightSum = weights.reduce((sum, weight) => sum + weight, 0);

  return weights.map((weight, index) => {
    const base = Math.round((weight / weightSum) * totalViews);
    const variance = ((index * 17) % 11) - 5;
    return Math.max(8, Math.min(100, Math.round((base / totalViews) * 100) + variance));
  });
}

export function getPropertyListingPerformance(
  property: Property,
  fallback?: ListingPerformance,
): ListingPerformance {
  if (fallback && fallback.propertyId === property.id) {
    return fallback;
  }

  return {
    propertyId: property.id,
    dailyViews: generateDailyViews(property.views),
    totalViews: property.views,
    inquiries: property.inquiries,
    saves: property.saves,
    daysListed: property.daysOnMarket,
    viewsChangePercent: Math.min(
      48,
      Math.max(12, Math.round(property.views / 40)),
    ),
  };
}

export function formatAvailableDate(date?: string): string {
  if (!date) return "Available now";

  return new Date(date).toLocaleDateString("en-US", {
    month: "long",
    day: "numeric",
    year: "numeric",
  });
}

export function formatPropertyType(type: Property["type"]): string {
  return type.charAt(0).toUpperCase() + type.slice(1);
}
