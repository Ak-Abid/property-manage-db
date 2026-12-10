export interface KpiMetric {
  id: string;
  label: string;
  value: number;
  formattedValue: string;
  changePercent: number;
  changeDirection: "up" | "down";
  comparisonLabel: string;
  variant: "default" | "dark" | "accent";
  progressPercent?: number;
}

export interface MonthlyRevenue {
  month: string;
  monthIndex: number;
  sales: number;
  rentals: number;
  target: number;
}

export interface PropertyMixSegment {
  id: string;
  label: string;
  percentage: number;
  count: number;
  color: "black" | "gold" | "gray";
}

export interface RevenueSummary {
  total: number;
  formattedTotal: string;
  changePercent: number;
  peakMonth: string;
  avgMonthly: number;
  ytdTotal: number;
  growthYoY: number;
}

export interface MonthlyGrowthPoint {
  month: string;
  monthIndex: number;
  growth: number;
  revenue: number;
}

export interface MonthlySalesPoint {
  month: string;
  monthIndex: number;
  sales: number;
  target: number;
  deals: number;
}

export interface ListingPerformance {
  propertyId: string;
  dailyViews: number[];
  totalViews: number;
  inquiries: number;
  saves: number;
  daysListed: number;
  viewsChangePercent: number;
}

export interface MapCluster {
  id: string;
  count: number;
  type: "sale" | "rent" | "mixed";
  position: { top?: string; bottom?: string; left?: string; right?: string };
}

export interface DashboardStats {
  apartmentsSold: KpiMetric;
  apartmentsRented: KpiMetric;
  activeListings: KpiMetric;
  avgDaysOnMarket: KpiMetric;
  totalRevenue: KpiMetric;
  completedDeals: KpiMetric;
}
