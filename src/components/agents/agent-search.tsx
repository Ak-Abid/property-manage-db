"use client";

import { SearchInput } from "@/components/shared/search-input";

interface AgentSearchProps {
  value: string;
  onChange: (value: string) => void;
  className?: string;
}

export function AgentSearch({ value, onChange, className }: AgentSearchProps) {
  return (
    <SearchInput
      value={value}
      onChange={onChange}
      placeholder="Search agents…"
      aria-label="Search agents"
      className={className}
    />
  );
}
