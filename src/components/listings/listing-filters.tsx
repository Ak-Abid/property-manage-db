"use client";

import { FilterPillGroup } from "@/components/shared/filter-pill-group";
import { LISTING_FILTERS } from "@/lib/constants";
import type { ListingFilter } from "@/lib/listings-utils";
import { cn } from "@/lib/utils";

const FILTER_OPTIONS = LISTING_FILTERS.map((filter) => ({
  value: filter,
  label: filter,
}));

interface ListingFiltersProps {
  activeFilter: ListingFilter;
  onFilterChange: (filter: ListingFilter) => void;
}

export function ListingFilters({
  activeFilter,
  onFilterChange,
}: ListingFiltersProps) {
  return (
    <FilterPillGroup
      options={FILTER_OPTIONS}
      value={activeFilter}
      onChange={onFilterChange}
      size="md"
      aria-label="Property type filters"
      className={cn("no-scrollbar gap-2 overflow-x-auto pb-1")}
    />
  );
}
