"use client";

import { motion } from "framer-motion";
import {
  Calendar,
  Check,
  Home,
  UserPlus,
  XCircle,
  type LucideIcon,
} from "lucide-react";

import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import type { Activity, ActivityType } from "@/types";
import { activityItemVariants, staggerContainerVariants } from "@/lib/motion";
import { cn } from "@/lib/utils";

const ACTIVITY_CONFIG: Record<
  ActivityType,
  { icon: LucideIcon; bg: string; stroke: string }
> = {
  deal_closed: { icon: Check, bg: "bg-green-100 dark:bg-green-950", stroke: "text-green-600" },
  new_client: { icon: UserPlus, bg: "bg-blue-100 dark:bg-blue-950", stroke: "text-blue-600" },
  new_listing: { icon: Home, bg: "bg-amber-100 dark:bg-amber-950", stroke: "text-amber-600" },
  appointment_booked: { icon: Calendar, bg: "bg-purple-100 dark:bg-purple-950", stroke: "text-purple-600" },
  offer_declined: { icon: XCircle, bg: "bg-red-100 dark:bg-red-950", stroke: "text-red-600" },
};

const STATUS_BADGE: Record<string, string> = {
  closed: "bg-green-50 text-green-700 dark:bg-green-950 dark:text-green-400",
  new: "bg-blue-50 text-blue-700 dark:bg-blue-950 dark:text-blue-400",
  declined: "bg-red-50 text-red-600 dark:bg-red-950 dark:text-red-400",
};

interface RecentActivityProps {
  activities: Activity[];
}

export function RecentActivity({ activities }: RecentActivityProps) {
  return (
    <Card className="h-full border-0 shadow-card">
      <CardHeader className="pb-3">
        <div className="flex items-center justify-between">
          <CardTitle className="text-md">Recent Activity</CardTitle>
          <button
            type="button"
            className="text-xs text-muted-foreground transition-colors hover:text-foreground"
          >
            View all
          </button>
        </div>
      </CardHeader>
      <CardContent>
        <motion.div
          variants={staggerContainerVariants}
          initial="hidden"
          animate="visible"
          className="space-y-4"
        >
          {activities.map((activity, index) => {
            const config = ACTIVITY_CONFIG[activity.type];
            const Icon = config.icon;

            return (
              <motion.div
                key={activity.id}
                variants={activityItemVariants}
                custom={index}
                className="flex gap-3"
              >
                <div
                  className={cn(
                    "mt-0.5 flex size-8 shrink-0 items-center justify-center rounded-full",
                    config.bg,
                  )}
                >
                  <Icon className={cn("size-3.5", config.stroke)} />
                </div>
                <div className="min-w-0 flex-1">
                  <p className="text-sm font-medium">{activity.title}</p>
                  <p className="text-xs text-muted-foreground">{activity.subtitle}</p>
                </div>
                {activity.status && (
                  <Badge
                    variant="secondary"
                    className={cn(
                      "h-fit rounded-pill px-2 py-0.5 text-[10px] font-semibold capitalize",
                      STATUS_BADGE[activity.status],
                    )}
                  >
                    {activity.status}
                  </Badge>
                )}
              </motion.div>
            );
          })}
        </motion.div>
      </CardContent>
    </Card>
  );
}
