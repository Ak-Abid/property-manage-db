"use client";

import { LayoutGrid, List } from "lucide-react";

import { Button } from "@/components/ui/button";
import type { ListingsViewMode } from "@/lib/listings-utils";
import { cn } from "@/lib/utils";

interface ViewToggleProps {
  view: ListingsViewMode;
  onViewChange: (view: ListingsViewMode) => void;
  className?: string;
}

export function ViewToggle({ view, onViewChange, className }: ViewToggleProps) {
  return (
    <div
      className={cn(
        "flex items-center gap-1 rounded-pill bg-brand-border p-1",
        className,
      )}
    >
      <Button
        type="button"
        variant="ghost"
        size="icon-sm"
        onClick={() => onViewChange("grid")}
        className={cn(
          "size-7 rounded-pill",
          view === "grid" && "bg-card shadow-sm hover:bg-card",
        )}
        aria-label="Grid view"
        aria-pressed={view === "grid"}
      >
        <LayoutGrid className="size-3.5" />
      </Button>
      <Button
        type="button"
        variant="ghost"
        size="icon-sm"
        onClick={() => onViewChange("list")}
        className={cn(
          "size-7 rounded-pill",
          view === "list" && "bg-card shadow-sm hover:bg-card",
        )}
        aria-label="List view"
        aria-pressed={view === "list"}
      >
        <List className="size-3.5" />
      </Button>
    </div>
  );
}
