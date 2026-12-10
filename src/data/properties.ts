import type { Property } from "@/types";

import { properties as generatedProperties } from "./_mock";

export const properties: Property[] = generatedProperties;

export function getPropertyById(id: string): Property | undefined {
  return properties.find((property) => property.id === id);
}

export function getFeaturedProperties(): Property[] {
  return properties.filter((property) => property.featured);
}

export function getPropertiesByAgent(agentId: string): Property[] {
  return properties.filter((property) => property.agentId === agentId);
}

export function getSimilarProperties(
  propertyId: string,
  limit = 3,
): Property[] {
  const current = getPropertyById(propertyId);
  if (!current) return properties.slice(0, limit);

  return properties
    .filter(
      (property) =>
        property.id !== propertyId && property.type === current.type,
    )
    .slice(0, limit);
}
