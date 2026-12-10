"use client";

import { Search } from "lucide-react";

import { Input } from "@/components/ui/input";
import { cn } from "@/lib/utils";

interface SearchInputProps {
  value: string;
  onChange: (value: string) => void;
  placeholder?: string;
  "aria-label"?: string;
  className?: string;
  inputClassName?: string;
}

export function SearchInput({
  value,
  onChange,
  placeholder = "Search…",
  "aria-label": ariaLabel,
  className,
  inputClassName,
}: SearchInputProps) {
  return (
    <div
      className={cn(
        "relative flex min-w-[220px] flex-1 items-center sm:max-w-sm",
        className,
      )}
    >
      <Search
        className="pointer-events-none absolute top-1/2 left-3 size-3.5 -translate-y-1/2 text-muted-foreground"
        aria-hidden
      />
      <Input
        type="search"
        value={value}
        onChange={(event) => onChange(event.target.value)}
        placeholder={placeholder}
        aria-label={ariaLabel ?? placeholder}
        className={cn(
          "h-9 rounded-pill border-brand-border bg-card pl-9 text-sm",
          inputClassName,
        )}
      />
    </div>
  );
}
