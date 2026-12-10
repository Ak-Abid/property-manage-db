"use client";

import { ChevronDown } from "lucide-react";

import { Button } from "@/components/ui/button";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import {
  LISTING_SORT_OPTIONS,
  type ListingsSortOption,
} from "@/lib/listings-utils";

interface SortDropdownProps {
  value: ListingsSortOption;
  onChange: (value: ListingsSortOption) => void;
}

export function SortDropdown({ value, onChange }: SortDropdownProps) {
  const activeLabel =
    LISTING_SORT_OPTIONS.find((option) => option.value === value)?.label ??
    "Newest";

  return (
    <div className="flex items-center gap-2 text-xs text-muted-foreground">
      <span className="hidden sm:inline">Sort by:</span>
      <DropdownMenu>
        <DropdownMenuTrigger asChild>
          <Button
            variant="outline"
            size="sm"
            className="h-7 rounded-pill text-xs"
          >
            {activeLabel}
            <ChevronDown className="size-2.5" />
          </Button>
        </DropdownMenuTrigger>
        <DropdownMenuContent align="end" className="min-w-44">
          {LISTING_SORT_OPTIONS.map((option) => (
            <DropdownMenuItem
              key={option.value}
              onClick={() => onChange(option.value)}
              className="justify-between"
            >
              {option.label}
              {value === option.value && (
                <span className="text-micro text-brand-accent">✓</span>
              )}
            </DropdownMenuItem>
          ))}
        </DropdownMenuContent>
      </DropdownMenu>
    </div>
  );
}
