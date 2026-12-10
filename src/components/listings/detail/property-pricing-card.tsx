"use client";

import Link from "next/link";
import { motion } from "framer-motion";

import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import type { Property } from "@/types";
import { ROUTES } from "@/lib/constants";
import { formatPropertyPrice } from "@/lib/listings-utils";
import { formatAvailableDate } from "@/lib/property-detail-utils";
import { slideUpVariants } from "@/lib/motion";

interface PropertyPricingCardProps {
  property: Property;
}

export function PropertyPricingCard({ property }: PropertyPricingCardProps) {
  const { amount, suffix } = formatPropertyPrice(property);

  return (
    <motion.div variants={slideUpVariants} initial="hidden" animate="visible">
      <Card className="border-0 shadow-card ring-foreground/10">
        <CardHeader className="pb-2">
          <CardTitle className="text-md">Pricing</CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <div>
            <div className="flex items-baseline gap-1">
              <span className="text-2xl font-bold">{amount}</span>
              {suffix && (
                <span className="text-sm text-muted-foreground">{suffix}</span>
              )}
            </div>
            <p className="mt-1 text-xs text-muted-foreground">
              Available from{" "}
              <span className="font-medium text-foreground">
                {formatAvailableDate(property.availableFrom)}
              </span>
            </p>
          </div>

          <div className="grid grid-cols-3 gap-2 text-center">
            <MiniStat label="days listed" value={String(property.daysOnMarket)} />
            <MiniStat label="inquiries" value={String(property.inquiries)} />
            <MiniStat label="rating" value={`${property.rating}★`} />
          </div>

          <Button className="w-full rounded-pill" asChild>
            <Link href={ROUTES.appointments}>Schedule a Viewing</Link>
          </Button>
          <Button variant="outline" className="w-full rounded-pill">
            Make an Offer
          </Button>
        </CardContent>
      </Card>
    </motion.div>
  );
}

function MiniStat({ label, value }: { label: string; value: string }) {
  return (
    <div className="rounded-xl bg-brand-tag px-2 py-2.5">
      <p className="text-xs font-bold">{value}</p>
      <p className="text-[9px] text-muted-foreground">{label}</p>
    </div>
  );
}
