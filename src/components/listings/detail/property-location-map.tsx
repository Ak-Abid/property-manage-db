"use client";

import { motion } from "framer-motion";
import { MapPin, Navigation } from "lucide-react";

import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import type { Property } from "@/types";
import { formatAddress } from "@/lib/format";
import { slideUpVariants } from "@/lib/motion";

interface PropertyLocationMapProps {
  property: Property;
}

export function PropertyLocationMap({ property }: PropertyLocationMapProps) {
  const { lat, lng } = property.coordinates;

  return (
    <motion.div variants={slideUpVariants} initial="hidden" animate="visible">
      <Card className="border-0 shadow-card ring-foreground/10">
        <CardHeader className="pb-3">
          <div className="flex items-center justify-between gap-3">
            <CardTitle className="text-md">Location</CardTitle>
            <Button variant="outline" size="sm" className="h-7 rounded-pill text-xs">
              <Navigation className="size-3" />
              Directions
            </Button>
          </div>
        </CardHeader>
        <CardContent className="space-y-4">
          <div
            className="relative overflow-hidden rounded-xl"
            style={{
              height: 220,
              background:
                "linear-gradient(145deg, #e2ecd8 0%, #d4e0c8 50%, #c8d8ba 100%)",
            }}
          >
            <svg
              className="absolute inset-0 size-full opacity-15"
              viewBox="0 0 300 220"
              preserveAspectRatio="none"
              aria-hidden
            >
              {[60, 120, 180, 240].map((x) => (
                <line
                  key={`v-${x}`}
                  x1={x}
                  y1={0}
                  x2={x}
                  y2={220}
                  stroke="#557"
                  strokeWidth={0.5}
                />
              ))}
              {[55, 110, 165].map((y) => (
                <line
                  key={`h-${y}`}
                  x1={0}
                  y1={y}
                  x2={300}
                  y2={y}
                  stroke="#557"
                  strokeWidth={0.5}
                />
              ))}
              <path
                d="M0 80 Q90 75 160 90 T300 85"
                stroke="#B8C8A8"
                strokeWidth={3}
                fill="none"
              />
              <path
                d="M100 0 Q105 80 108 150 T112 220"
                stroke="#B8C8A8"
                strokeWidth={3}
                fill="none"
              />
            </svg>

            <div className="absolute top-[42%] left-1/2 -translate-x-1/2 -translate-y-1/2">
              <div className="relative">
                <div className="absolute -inset-3 animate-ping rounded-full bg-brand-accent/30" />
                <div className="relative flex size-10 items-center justify-center rounded-full bg-brand-primary shadow-lg">
                  <MapPin className="size-4 text-white" />
                </div>
              </div>
            </div>

            <div className="absolute right-3 bottom-3 rounded-lg bg-white/95 px-2 py-1 text-[10px] font-medium shadow-sm">
              {lat.toFixed(4)}, {lng.toFixed(4)}
            </div>
          </div>

          <div className="flex items-start gap-2 text-sm">
            <MapPin className="mt-0.5 size-4 shrink-0 text-brand-accent" />
            <div>
              <p className="font-medium">{formatAddress(property.address)}</p>
              <p className="text-xs text-muted-foreground">
                Midtown Manhattan · Walking distance to transit
              </p>
            </div>
          </div>
        </CardContent>
      </Card>
    </motion.div>
  );
}
