import type {
  Activity,
  DashboardStats,
  ListingPerformance,
  MapCluster,
  MonthlyGrowthPoint,
  MonthlyRevenue,
  MonthlySalesPoint,
  PropertyMixSegment,
  RevenueSummary,
} from "@/types";

export const dashboardStats: DashboardStats = {
  apartmentsSold: {
    id: "kpi-sold",
    label: "Apartments Sold",
    value: 276_880,
    formattedValue: "276,880",
    changePercent: 12,
    changeDirection: "up",
    comparisonLabel: "vs $248k last month",
    variant: "default",
    progressPercent: 90,
  },
  apartmentsRented: {
    id: "kpi-rented",
    label: "Apartments Rented",
    value: 346_590,
    formattedValue: "346,590",
    changePercent: 8,
    changeDirection: "up",
    comparisonLabel: "vs $320k last month",
    variant: "default",
    progressPercent: 65,
  },
  activeListings: {
    id: "kpi-listings",
    label: "Active Listings",
    value: 50,
    formattedValue: "50",
    changePercent: 0,
    changeDirection: "up",
    comparisonLabel: "36 new this week",
    variant: "dark",
  },
  avgDaysOnMarket: {
    id: "kpi-dom",
    label: "Avg. Days on Market",
    value: 18,
    formattedValue: "18",
    changePercent: 3,
    changeDirection: "down",
    comparisonLabel: "↓ 3 days vs last mo.",
    variant: "accent",
  },
  totalRevenue: {
    id: "kpi-revenue",
    label: "Total Revenue",
    value: 873_420,
    formattedValue: "873,420",
    changePercent: 14.2,
    changeDirection: "up",
    comparisonLabel: "This month",
    variant: "default",
  },
  completedDeals: {
    id: "kpi-deals",
    label: "Completed Deals",
    value: 1_269,
    formattedValue: "1,269",
    changePercent: 0,
    changeDirection: "up",
    comparisonLabel: "This Month",
    variant: "default",
  },
};

export const monthlyRevenue: MonthlyRevenue[] = [
  { month: "Jan", monthIndex: 0, sales: 55, rentals: 40, target: 50 },
  { month: "Feb", monthIndex: 1, sales: 62, rentals: 45, target: 52 },
  { month: "Mar", monthIndex: 2, sales: 48, rentals: 38, target: 50 },
  { month: "Apr", monthIndex: 3, sales: 70, rentals: 55, target: 58 },
  { month: "May", monthIndex: 4, sales: 80, rentals: 65, target: 65 },
  { month: "Jun", monthIndex: 5, sales: 90, rentals: 72, target: 70 },
  { month: "Jul", monthIndex: 6, sales: 75, rentals: 60, target: 68 },
  { month: "Aug", monthIndex: 7, sales: 88, rentals: 70, target: 72 },
  { month: "Sep", monthIndex: 8, sales: 65, rentals: 50, target: 60 },
  { month: "Oct", monthIndex: 9, sales: 72, rentals: 58, target: 65 },
  { month: "Nov", monthIndex: 10, sales: 85, rentals: 68, target: 75 },
  { month: "Dec", monthIndex: 11, sales: 95, rentals: 80, target: 85 },
];

export const revenueSummary: RevenueSummary = {
  total: 873_420,
  formattedTotal: "873,420",
  changePercent: 14.2,
  peakMonth: "December",
  avgMonthly: 72_800,
  ytdTotal: 873_420,
  growthYoY: 18.4,
};

export const monthlySales: MonthlySalesPoint[] = [
  { month: "Jan", monthIndex: 0, sales: 520_000, target: 480_000, deals: 18 },
  { month: "Feb", monthIndex: 1, sales: 580_000, target: 500_000, deals: 21 },
  { month: "Mar", monthIndex: 2, sales: 460_000, target: 490_000, deals: 16 },
  { month: "Apr", monthIndex: 3, sales: 640_000, target: 560_000, deals: 24 },
  { month: "May", monthIndex: 4, sales: 720_000, target: 620_000, deals: 27 },
  { month: "Jun", monthIndex: 5, sales: 810_000, target: 680_000, deals: 31 },
  { month: "Jul", monthIndex: 6, sales: 690_000, target: 650_000, deals: 25 },
  { month: "Aug", monthIndex: 7, sales: 780_000, target: 700_000, deals: 29 },
  { month: "Sep", monthIndex: 8, sales: 610_000, target: 590_000, deals: 22 },
  { month: "Oct", monthIndex: 9, sales: 670_000, target: 620_000, deals: 24 },
  { month: "Nov", monthIndex: 10, sales: 760_000, target: 710_000, deals: 28 },
  { month: "Dec", monthIndex: 11, sales: 890_000, target: 780_000, deals: 34 },
];

export const monthlyGrowth: MonthlyGrowthPoint[] = [
  { month: "Jan", monthIndex: 0, growth: 6.2, revenue: 620_000 },
  { month: "Feb", monthIndex: 1, growth: 8.4, revenue: 680_000 },
  { month: "Mar", monthIndex: 2, growth: 4.1, revenue: 590_000 },
  { month: "Apr", monthIndex: 3, growth: 10.8, revenue: 740_000 },
  { month: "May", monthIndex: 4, growth: 12.6, revenue: 820_000 },
  { month: "Jun", monthIndex: 5, growth: 14.2, revenue: 873_420 },
  { month: "Jul", monthIndex: 6, growth: 9.5, revenue: 760_000 },
  { month: "Aug", monthIndex: 7, growth: 11.3, revenue: 810_000 },
  { month: "Sep", monthIndex: 8, growth: 5.8, revenue: 670_000 },
  { month: "Oct", monthIndex: 9, growth: 7.9, revenue: 710_000 },
  { month: "Nov", monthIndex: 10, growth: 13.1, revenue: 850_000 },
  { month: "Dec", monthIndex: 11, growth: 16.4, revenue: 920_000 },
];

export const propertyMix: PropertyMixSegment[] = [
  {
    id: "mix-houses",
    label: "Houses",
    percentage: 34,
    count: 17,
    color: "black",
  },
  {
    id: "mix-apartments",
    label: "Apartments",
    percentage: 48,
    count: 24,
    color: "gold",
  },
  {
    id: "mix-studios",
    label: "Studios",
    percentage: 18,
    count: 9,
    color: "gray",
  },
];

export const sparklineData = {
  revenue: [35, 50, 40, 70, 55, 80, 45, 90, 60, 100],
  deals: [30, 55, 45, 65, 50, 75, 40, 85, 60, 100],
};

export const listingPerformance: ListingPerformance = {
  propertyId: "prop-1",
  dailyViews: [
    20, 35, 28, 60, 45, 80, 55, 70, 90, 65, 88, 72, 95, 60, 48, 75, 82, 55,
    90, 78, 68, 88, 72, 65, 80, 90, 75, 95, 88, 100,
  ],
  totalViews: 1_251,
  inquiries: 34,
  saves: 89,
  daysListed: 18,
  viewsChangePercent: 34,
};

export const activities: Activity[] = [
  {
    id: "act-1",
    type: "deal_closed",
    title: "Deal closed — $987,000",
    subtitle: "Romance Living Rooms · 2h ago",
    timestamp: "2026-06-10T08:30:00Z",
    status: "closed",
  },
  {
    id: "act-2",
    type: "new_client",
    title: "New client — Sarah K.",
    subtitle: "Assigned to Riyad Noor · 4h ago",
    timestamp: "2026-06-10T06:30:00Z",
    status: "new",
  },
  {
    id: "act-3",
    type: "new_listing",
    title: "New listing added",
    subtitle: "Sky Residency, Brooklyn · 6h ago",
    timestamp: "2026-06-10T04:30:00Z",
  },
  {
    id: "act-4",
    type: "appointment_booked",
    title: "Appointment booked",
    subtitle: "Mr. James · Tomorrow 10am",
    timestamp: "2026-06-10T02:30:00Z",
  },
  {
    id: "act-5",
    type: "offer_declined",
    title: "Offer declined",
    subtitle: "Villa Azure — below ask · 1d ago",
    timestamp: "2026-06-09T10:00:00Z",
    status: "declined",
  },
];

export const mapClusters: MapCluster[] = [
  {
    id: "cluster-1",
    count: 24,
    type: "sale" as const,
    position: { top: "10%", right: "8%" },
  },
  {
    id: "cluster-2",
    count: 32,
    type: "rent" as const,
    position: { bottom: "8%", right: "10%" },
  },
  {
    id: "cluster-3",
    count: 8,
    type: "mixed" as const,
    position: { top: "55%", left: "35%" },
  },
];
