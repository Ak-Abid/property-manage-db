import type { Property } from "@/types";
import { formatAddress } from "@/lib/format";
import { LISTING_FILTERS } from "@/lib/constants";

export type ListingsViewMode = "grid" | "list";

export type ListingsSortOption =
  | "newest"
  | "price-asc"
  | "price-desc"
  | "rating"
  | "popular";

export type ListingFilter = (typeof LISTING_FILTERS)[number];

export const LISTING_SORT_OPTIONS: {
  value: ListingsSortOption;
  label: string;
}[] = [
  { value: "newest", label: "Newest" },
  { value: "price-asc", label: "Price: Low to High" },
  { value: "price-desc", label: "Price: High to Low" },
  { value: "rating", label: "Highest Rated" },
  { value: "popular", label: "Most Popular" },
];

function getComparablePrice(property: Property): number {
  return property.listingType === "rent"
    ? (property.pricePerMonth ?? property.price)
    : property.price;
}

export function filterPropertiesByCategory(
  properties: Property[],
  filter: ListingFilter,
): Property[] {
  if (filter === "All") return properties;

  switch (filter) {
    case "For Sale":
      return properties.filter((p) => p.listingType === "sale");
    case "For Rent":
      return properties.filter((p) => p.listingType === "rent");
    case "Houses":
      return properties.filter((p) => p.type === "house");
    case "Apartments":
      return properties.filter((p) => p.type === "apartment");
    case "Villas":
      return properties.filter((p) => p.type === "villa");
    default:
      return properties;
  }
}

export function searchProperties(
  properties: Property[],
  query: string,
): Property[] {
  const normalized = query.trim().toLowerCase();
  if (!normalized) return properties;

  return properties.filter((property) => {
    const haystack = [
      property.title,
      property.address.street,
      property.address.city,
      property.address.state,
      property.type,
      formatAddress(property.address),
    ]
      .join(" ")
      .toLowerCase();

    return haystack.includes(normalized);
  });
}

export function sortProperties(
  properties: Property[],
  sort: ListingsSortOption,
): Property[] {
  const sorted = [...properties];

  switch (sort) {
    case "newest":
      return sorted.sort(
        (a, b) =>
          new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime(),
      );
    case "price-asc":
      return sorted.sort(
        (a, b) => getComparablePrice(a) - getComparablePrice(b),
      );
    case "price-desc":
      return sorted.sort(
        (a, b) => getComparablePrice(b) - getComparablePrice(a),
      );
    case "rating":
      return sorted.sort((a, b) => b.rating - a.rating);
    case "popular":
      return sorted.sort((a, b) => b.views - a.views);
    default:
      return sorted;
  }
}

export function filterListings(
  properties: Property[],
  options: {
    query: string;
    filter: ListingFilter;
    sort: ListingsSortOption;
  },
): Property[] {
  const searched = searchProperties(properties, options.query);
  const filtered = filterPropertiesByCategory(searched, options.filter);
  return sortProperties(filtered, options.sort);
}

export function formatPropertyPrice(property: Property): {
  amount: string;
  suffix?: string;
} {
  if (property.listingType === "rent") {
    const value = property.pricePerMonth ?? property.price;
    return {
      amount: new Intl.NumberFormat("en-US", {
        style: "currency",
        currency: "USD",
        maximumFractionDigits: 0,
      }).format(value),
      suffix: "/mo",
    };
  }

  if (property.price >= 1_000_000) {
    return {
      amount: `$${(property.price / 1_000_000).toFixed(1)}M`,
    };
  }

  return {
    amount: new Intl.NumberFormat("en-US", {
      style: "currency",
      currency: "USD",
      maximumFractionDigits: 0,
    }).format(property.price),
  };
}
