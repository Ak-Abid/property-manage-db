import type {
  Address,
  Coordinates,
  ListingType,
  PropertyStatus,
  PropertyType,
} from "./common";

export interface PropertyAmenity {
  id: string;
  label: string;
  icon?: string;
}

export interface Property {
  id: string;
  title: string;
  description: string;
  address: Address;
  coordinates: Coordinates;
  type: PropertyType;
  listingType: ListingType;
  status: PropertyStatus;
  price: number;
  pricePerMonth?: number;
  images: string[];
  thumbnail: string;
  rating: number;
  reviewCount: number;
  beds: number;
  baths: number;
  sqft: number;
  garage: number;
  amenities: PropertyAmenity[];
  agentId: string;
  views: number;
  inquiries: number;
  saves: number;
  daysOnMarket: number;
  featured: boolean;
  availableFrom?: string;
  createdAt: string;
  updatedAt: string;
}

export interface PropertySummary
  extends Pick<
    Property,
    | "id"
    | "title"
    | "thumbnail"
    | "listingType"
    | "price"
    | "pricePerMonth"
    | "rating"
    | "reviewCount"
    | "beds"
    | "baths"
    | "sqft"
    | "status"
    | "type"
  > {
  addressLine: string;
}
