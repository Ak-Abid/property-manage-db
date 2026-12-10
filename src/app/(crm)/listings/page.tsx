import type { Metadata } from "next";

import { ListingsView } from "@/components/listings/listings-view";
import { properties } from "@/data";

export const metadata: Metadata = {
  title: "Listings",
  description: "Browse and manage property listings",
};

export default function ListingsPage() {
  return <ListingsView properties={properties} />;
}
