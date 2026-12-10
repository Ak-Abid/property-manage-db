"use client";

import { SearchInput } from "@/components/shared/search-input";

interface ListingSearchProps {
  value: string;
  onChange: (value: string) => void;
  className?: string;
}

export function ListingSearch({
  value,
  onChange,
  className,
}: ListingSearchProps) {
  return (
    <SearchInput
      value={value}
      onChange={onChange}
      placeholder="Search properties…"
      aria-label="Search properties"
      className={className}
    />
  );
}
