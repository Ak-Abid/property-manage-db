"use client";

import { Plus } from "lucide-react";

import { ListingSearch } from "@/components/listings/listing-search";
import { SortDropdown } from "@/components/listings/sort-dropdown";
import { ViewToggle } from "@/components/listings/view-toggle";
import { PageHeader } from "@/components/shared/page-header";
import { Button } from "@/components/ui/button";
import type { ListingsSortOption, ListingsViewMode } from "@/lib/listings-utils";

interface ListingsToolbarProps {
  search: string;
  onSearchChange: (value: string) => void;
  sort: ListingsSortOption;
  onSortChange: (value: ListingsSortOption) => void;
  view: ListingsViewMode;
  onViewChange: (view: ListingsViewMode) => void;
  resultCount: number;
}

export function ListingsHeader({
  resultCount,
  search,
  onSearchChange,
}: Pick<ListingsToolbarProps, "resultCount" | "search" | "onSearchChange">) {
  return (
    <PageHeader
      headingLevel="h1"
      title="All Listings"
      description={`${resultCount} ${resultCount === 1 ? "property" : "properties"} found`}
      actions={
        <>
          <ListingSearch value={search} onChange={onSearchChange} />
          <Button className="rounded-pill whitespace-nowrap">
            <Plus className="size-4" />
            Add Listing
          </Button>
        </>
      }
    />
  );
}

export function ListingsToolbar({
  sort,
  onSortChange,
  view,
  onViewChange,
}: Pick<
  ListingsToolbarProps,
  "sort" | "onSortChange" | "view" | "onViewChange"
>) {
  return (
    <div className="mb-4 flex items-center justify-between gap-3">
      <SortDropdown value={sort} onChange={onSortChange} />
      <ViewToggle view={view} onViewChange={onViewChange} />
    </div>
  );
}
