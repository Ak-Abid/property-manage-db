"use client";

import { useEffect, useState } from "react";
import { useTheme } from "next-themes";

import type { PropertyMixSegment } from "@/types";

export interface ChartTheme {
  primary: string;
  accent: string;
  muted: string;
  grid: string;
  border: string;
  card: string;
  foreground: string;
  tertiary: string;
  quaternary: string;
}

const LIGHT_FALLBACK: ChartTheme = {
  primary: "#111111",
  accent: "#d4a96a",
  muted: "#8a8a8a",
  grid: "#f0f0f0",
  border: "#e5e5e5",
  card: "#ffffff",
  foreground: "#111111",
  tertiary: "#d5d5d5",
  quaternary: "#f0f0f0",
};

const DARK_FALLBACK: ChartTheme = {
  primary: "#f5f5f5",
  accent: "#d4a96a",
  muted: "#a1a1a6",
  grid: "rgba(255, 255, 255, 0.06)",
  border: "rgba(255, 255, 255, 0.1)",
  card: "#1c1c1e",
  foreground: "#f5f5f5",
  tertiary: "#3a3a3c",
  quaternary: "rgba(255, 255, 255, 0.08)",
};

function readCssVar(name: string, fallback: string): string {
  if (typeof window === "undefined") return fallback;
  const value = getComputedStyle(document.documentElement)
    .getPropertyValue(name)
    .trim();
  return value || fallback;
}

export function useChartTheme(): ChartTheme {
  const { resolvedTheme } = useTheme();
  const [theme, setTheme] = useState<ChartTheme>(LIGHT_FALLBACK);

  useEffect(() => {
    const isDark = resolvedTheme === "dark";
    const fallback = isDark ? DARK_FALLBACK : LIGHT_FALLBACK;

    setTheme({
      primary: readCssVar("--chart-1", fallback.primary),
      accent: readCssVar("--chart-2", fallback.accent),
      tertiary: readCssVar("--chart-3", fallback.tertiary),
      muted: readCssVar("--chart-4", fallback.muted),
      quaternary: readCssVar("--chart-5", fallback.quaternary),
      grid: readCssVar("--brand-border-subtle", fallback.grid),
      border: readCssVar("--border", fallback.border),
      card: readCssVar("--card", fallback.card),
      foreground: readCssVar("--foreground", fallback.foreground),
    });
  }, [resolvedTheme]);

  return theme;
}

export function getPropertyMixColor(
  color: PropertyMixSegment["color"],
  theme: ChartTheme,
): string {
  switch (color) {
    case "black":
      return theme.primary;
    case "gold":
      return theme.accent;
    case "gray":
      return theme.tertiary;
    default:
      return theme.quaternary;
  }
}

export function formatChartCurrency(value: number, compact = false): string {
  if (compact && value >= 1_000_000) {
    return `$${(value / 1_000_000).toFixed(1)}M`;
  }
  if (compact && value >= 1_000) {
    return `$${Math.round(value / 1_000)}k`;
  }
  return new Intl.NumberFormat("en-US", {
    style: "currency",
    currency: "USD",
    maximumFractionDigits: 0,
  }).format(value);
}

export const CHART_ANIMATION = {
  duration: 600,
  easing: "ease-out" as const,
};

export const CHART_MARGIN = {
  top: 8,
  right: 8,
  left: -12,
  bottom: 0,
};
