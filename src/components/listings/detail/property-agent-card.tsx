"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { Mail, Phone } from "lucide-react";

import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { Button } from "@/components/ui/button";
import type { Agent } from "@/types";
import { ROUTES } from "@/lib/constants";
import { formatCurrency } from "@/lib/format";
import { slideUpVariants } from "@/lib/motion";
import { cn } from "@/lib/utils";

interface PropertyAgentCardProps {
  agent: Agent;
}

export function PropertyAgentCard({ agent }: PropertyAgentCardProps) {
  return (
    <motion.div variants={slideUpVariants} initial="hidden" animate="visible">
      <Card className="border-0 shadow-card ring-foreground/10">
        <CardHeader className="pb-3">
          <CardTitle className="text-md">Listed by</CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="flex items-center gap-3">
            <Avatar className="size-12">
              <AvatarFallback
                className={cn(
                  "bg-gradient-to-br text-sm font-bold text-white",
                  agent.avatarGradient,
                )}
              >
                {agent.initials}
              </AvatarFallback>
            </Avatar>
            <div>
              <p className="font-semibold">{agent.name}</p>
              <p className="text-xs text-muted-foreground">{agent.role}</p>
              <div className="mt-0.5 flex items-center gap-1">
                <span className="text-[10px] text-yellow-500">★★★★★</span>
                <span className="text-[10px] text-muted-foreground">
                  {agent.satisfactionRate}% satisfaction
                </span>
              </div>
            </div>
          </div>

          <div className="grid grid-cols-3 gap-2 text-center">
            <StatBox label="deals" value={String(agent.dealsCount)} />
            <StatBox
              label="volume"
              value={formatCurrency(agent.volume, { compact: true })}
            />
            <StatBox label="exp." value={`${agent.experienceYears}yr`} />
          </div>

          <div className="flex gap-2">
            <Button
              variant="outline"
              className="flex-1 rounded-pill"
              asChild
            >
              <a href={`tel:${agent.phone}`}>
                <Phone className="size-3.5" />
                Call
              </a>
            </Button>
            <Button className="flex-1 rounded-pill" asChild>
              <Link href={ROUTES.messages}>
                <Mail className="size-3.5" />
                Message
              </Link>
            </Button>
          </div>
        </CardContent>
      </Card>
    </motion.div>
  );
}

function StatBox({ label, value }: { label: string; value: string }) {
  return (
    <div className="rounded-xl bg-brand-tag px-2 py-2">
      <p className="text-xs font-bold">{value}</p>
      <p className="text-[9px] text-muted-foreground">{label}</p>
    </div>
  );
}
