"use client";

import Image from "next/image";
import Link from "next/link";
import { ChevronDown, MoreHorizontal, Search } from "lucide-react";

import { FadeIn } from "@/components/motion";

import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { Button } from "@/components/ui/button";
import { StatusBadge } from "@/components/dashboard/status-badge";
import type { Agent, Property } from "@/types";
import { ROUTES } from "@/lib/constants";
import { formatAddress, formatCurrency, formatNumber } from "@/lib/format";
import { cn } from "@/lib/utils";

interface PropertyTableProps {
  properties: Property[];
  agents: Agent[];
}

export function PropertyTable({ properties, agents }: PropertyTableProps) {
  const agentMap = new Map(agents.map((agent) => [agent.id, agent]));

  return (
    <FadeIn inView>
    <Card className="border-0 shadow-card">
      <CardHeader className="pb-3">
        <div className="flex flex-wrap items-center gap-2">
          <CardTitle className="mr-2 text-md">All Properties</CardTitle>
          {["District", "Type", "Status"].map((filter) => (
            <Button
              key={filter}
              variant="outline"
              size="sm"
              className="h-7 rounded-pill text-xs"
            >
              {filter}
              <ChevronDown className="size-2.5" />
            </Button>
          ))}
          <div className="ml-auto flex items-center gap-1.5 rounded-pill border border-brand-border bg-brand-tag px-3 py-1.5 text-xs text-muted-foreground">
            <Search className="size-3" />
            Search
          </div>
        </div>
      </CardHeader>
      <CardContent className="overflow-x-auto" tabIndex={0} aria-label="Properties table, scroll horizontally on small screens">
        <Table className="min-w-[580px]">
          <TableHeader>
            <TableRow className="border-brand-border hover:bg-transparent">
              <TableHead className="text-[11px] font-medium text-muted-foreground">
                Property
              </TableHead>
              <TableHead className="text-[11px] font-medium text-muted-foreground">
                Type
              </TableHead>
              <TableHead className="text-[11px] font-medium text-muted-foreground">
                Agent
              </TableHead>
              <TableHead className="text-[11px] font-medium text-muted-foreground">
                Price
              </TableHead>
              <TableHead className="text-[11px] font-medium text-muted-foreground">
                Views
              </TableHead>
              <TableHead className="text-[11px] font-medium text-muted-foreground">
                Status
              </TableHead>
              <TableHead className="w-10" />
            </TableRow>
          </TableHeader>
          <TableBody>
            {properties.map((property) => {
              const agent = agentMap.get(property.agentId);
              const price =
                property.listingType === "rent"
                  ? `${formatCurrency(property.pricePerMonth ?? property.price)}/mo`
                  : formatCurrency(property.price);

              return (
                <TableRow
                  key={property.id}
                  className="cursor-pointer border-brand-border-subtle hover:bg-brand-tag/50"
                >
                  <TableCell className="py-3">
                    <Link
                      href={ROUTES.listingDetail(property.id)}
                      className="flex items-center gap-3"
                    >
                      <div className="relative size-10 shrink-0 overflow-hidden rounded-lg">
                        <Image
                          src={property.thumbnail}
                          alt={property.title}
                          fill
                          className="object-cover"
                          sizes="40px"
                        />
                      </div>
                      <div>
                        <p className="text-sm font-semibold">{property.title}</p>
                        <p className="text-xs text-muted-foreground">
                          {formatAddress(property.address)}
                        </p>
                      </div>
                    </Link>
                  </TableCell>
                  <TableCell className="capitalize text-sm text-muted-foreground">
                    {property.type}
                  </TableCell>
                  <TableCell>
                    {agent && (
                      <div className="flex items-center gap-1.5">
                        <Avatar className="size-6">
                          <AvatarFallback
                            className={cn(
                              "bg-gradient-to-br text-[9px] font-bold text-white",
                              agent.avatarGradient,
                            )}
                          >
                            {agent.initials}
                          </AvatarFallback>
                        </Avatar>
                        <span className="text-sm text-muted-foreground">
                          {agent.name}
                        </span>
                      </div>
                    )}
                  </TableCell>
                  <TableCell className="text-sm font-semibold">{price}</TableCell>
                  <TableCell className="text-sm text-muted-foreground">
                    {formatNumber(property.views)}
                  </TableCell>
                  <TableCell>
                    <StatusBadge status={property.status} />
                  </TableCell>
                  <TableCell>
                    <Button
                      variant="ghost"
                      size="icon-sm"
                      className="rounded-pill"
                      aria-label={`Actions for ${property.title}`}
                    >
                      <MoreHorizontal className="size-3.5" aria-hidden />
                    </Button>
                  </TableCell>
                </TableRow>
              );
            })}
          </TableBody>
        </Table>
      </CardContent>
    </Card>
    </FadeIn>
  );
}
