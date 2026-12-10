"use client";

import { FeaturedPropertyHero } from "@/components/dashboard/featured-property-hero";
import { KpiGrid } from "@/components/dashboard/kpi-grid";
import { NotificationsPanel } from "@/components/dashboard/notifications-panel";
import { PropertyMap } from "@/components/dashboard/property-map";
import { PropertyObjectsGrid } from "@/components/dashboard/property-objects-grid";
import { PropertyTable } from "@/components/dashboard/property-table";
import { RecentActivity } from "@/components/dashboard/recent-activity";
import { TopAgents } from "@/components/dashboard/top-agents";
import { RevenueAnalytics } from "@/components/charts/revenue-analytics";
import { StaggerChildren, StaggerItem } from "@/components/motion";
import type {
  Activity,
  Agent,
  KpiMetric,
  MapCluster,
  MonthlyRevenue,
  Notification,
  Property,
  RevenueSummary,
} from "@/types";

export interface DashboardViewProps {
  kpiMetrics: KpiMetric[];
  featuredProperty: Property;
  monthlyRevenue: MonthlyRevenue[];
  revenueSummary: RevenueSummary;
  propertyObjects: Property[];
  activities: Activity[];
  agents: Agent[];
  notifications: Notification[];
  unreadNotificationCount: number;
  tableProperties: Property[];
  mapClusters: MapCluster[];
}

export function DashboardView({
  kpiMetrics,
  featuredProperty,
  monthlyRevenue,
  revenueSummary,
  propertyObjects,
  activities,
  agents,
  notifications,
  unreadNotificationCount,
  tableProperties,
  mapClusters,
}: DashboardViewProps) {
  return (
    <StaggerChildren className="space-y-4">
      <StaggerItem>
        <section className="grid grid-cols-1 gap-4 lg:grid-cols-2">
          <KpiGrid metrics={kpiMetrics} />
          <FeaturedPropertyHero property={featuredProperty} />
        </section>
      </StaggerItem>

      <StaggerItem>
        <section className="grid grid-cols-1 gap-4 lg:grid-cols-2">
          <RevenueAnalytics data={monthlyRevenue} summary={revenueSummary} />
          <PropertyObjectsGrid properties={propertyObjects} />
        </section>
      </StaggerItem>

      <StaggerItem>
        <section className="grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-3">
          <RecentActivity activities={activities} />
          <TopAgents agents={agents} />
          <NotificationsPanel
            notifications={notifications}
            unreadCount={unreadNotificationCount}
          />
        </section>
      </StaggerItem>

      <StaggerItem>
        <section className="grid grid-cols-1 gap-4 lg:grid-cols-3">
          <div className="lg:col-span-2">
            <PropertyTable properties={tableProperties} agents={agents} />
          </div>
          <PropertyMap clusters={mapClusters} />
        </section>
      </StaggerItem>
    </StaggerChildren>
  );
}
