import type { Metadata } from "next";

import { DashboardView } from "@/components/dashboard/dashboard-view";
import {
  activities,
  agents,
  dashboardStats,
  getFeaturedProperties,
  getTopAgents,
  getUnreadNotificationCount,
  mapClusters,
  monthlyRevenue,
  notifications,
  properties,
  revenueSummary,
} from "@/data";

export const metadata: Metadata = {
  title: "Dashboard",
  description: "Real estate CRM dashboard overview",
};

export default function DashboardPage() {
  const featured =
    getFeaturedProperties().find((p) => p.id === "prop-4") ??
    getFeaturedProperties()[0] ??
    properties[0];

  const kpiMetrics = [
    dashboardStats.apartmentsSold,
    dashboardStats.apartmentsRented,
    dashboardStats.activeListings,
    dashboardStats.avgDaysOnMarket,
  ];

  return (
    <DashboardView
      kpiMetrics={kpiMetrics}
      featuredProperty={featured}
      monthlyRevenue={monthlyRevenue}
      revenueSummary={revenueSummary}
      propertyObjects={properties.slice(0, 6)}
      activities={activities}
      agents={getTopAgents()}
      notifications={notifications}
      unreadNotificationCount={getUnreadNotificationCount()}
      tableProperties={properties.slice(0, 4)}
      mapClusters={mapClusters}
    />
  );
}
