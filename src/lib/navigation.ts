import {
  Bell,
  Building2,
  Calendar,
  LayoutDashboard,
  MessageSquare,
  Settings,
  Users,
  type LucideIcon,
} from "lucide-react";

import { getPropertyById } from "@/data";
import { BREADCRUMB_LABELS, ROUTES } from "@/lib/constants";

export const NAV_ICONS: Record<string, LucideIcon> = {
  LayoutDashboard,
  Building2,
  Calendar,
  MessageSquare,
  Users,
  Bell,
  Settings,
};

export function isNavItemActive(pathname: string, href: string): boolean {
  if (href === ROUTES.dashboard) {
    return pathname === ROUTES.dashboard;
  }

  return pathname === href || pathname.startsWith(`${href}/`);
}

export interface BreadcrumbSegment {
  label: string;
  href?: string;
}

export function getBreadcrumbSegments(pathname: string): BreadcrumbSegment[] {
  const segments = pathname.split("/").filter(Boolean);

  if (segments.length === 0) {
    return [{ label: BREADCRUMB_LABELS.dashboard }];
  }

  const crumbs: BreadcrumbSegment[] = [
    { label: "Home", href: ROUTES.dashboard },
  ];

  if (segments[0] === "listings" && segments.length === 2) {
    crumbs.push({ label: BREADCRUMB_LABELS.listings, href: ROUTES.listings });
    const property = getPropertyById(segments[1]);
    crumbs.push({
      label: property?.title ?? "Property Details",
    });
    return crumbs;
  }

  segments.forEach((segment, index) => {
    const href = `/${segments.slice(0, index + 1).join("/")}`;
    const label = BREADCRUMB_LABELS[segment] ?? segment;
    const isLast = index === segments.length - 1;

    crumbs.push(isLast ? { label } : { label, href });
  });

  return crumbs;
}
