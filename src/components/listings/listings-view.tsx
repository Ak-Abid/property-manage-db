"use client";

import { useDeferredValue, useMemo, useState } from "react";

import { ListingFilters } from "@/components/listings/listing-filters";
import {
  ListingsHeader,
  ListingsToolbar,
} from "@/components/listings/listings-toolbar";
import { ListingsResults } from "@/components/listings/listings-results";
import { StaggerChildren, StaggerItem } from "@/components/motion";
import type { Property } from "@/types";
import {
  filterListings,
  type ListingFilter,
  type ListingsSortOption,
  type ListingsViewMode,
} from "@/lib/listings-utils";

interface ListingsViewProps {
  properties: Property[];
}

export function ListingsView({ properties }: ListingsViewProps) {
  const [search, setSearch] = useState("");
  const [filter, setFilter] = useState<ListingFilter>("All");
  const [sort, setSort] = useState<ListingsSortOption>("newest");
  const [view, setView] = useState<ListingsViewMode>("grid");

  const deferredSearch = useDeferredValue(search);

  const filteredProperties = useMemo(
    () =>
      filterListings(properties, {
        query: deferredSearch,
        filter,
        sort,
      }),
    [properties, deferredSearch, filter, sort],
  );

  return (
    <StaggerChildren className="space-y-5">
      <StaggerItem>
        <ListingsHeader
          resultCount={filteredProperties.length}
          search={search}
          onSearchChange={setSearch}
        />
      </StaggerItem>

      <StaggerItem>
        <ListingFilters activeFilter={filter} onFilterChange={setFilter} />
      </StaggerItem>

      <StaggerItem>
        <ListingsToolbar
          sort={sort}
          onSortChange={setSort}
          view={view}
          onViewChange={setView}
        />
      </StaggerItem>

      <StaggerItem>
        <ListingsResults properties={filteredProperties} view={view} />
      </StaggerItem>
    </StaggerChildren>
  );
}
