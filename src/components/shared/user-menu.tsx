"use client";

import Link from "next/link";
import {
  LogOut,
  Settings,
  User,
} from "lucide-react";

import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { Button } from "@/components/ui/button";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuGroup,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { defaultSettings } from "@/data";
import { ROUTES } from "@/lib/constants";
import { cn } from "@/lib/utils";

interface UserMenuProps {
  compact?: boolean;
}

export function UserMenu({ compact = false }: UserMenuProps) {
  const { profile } = defaultSettings;

  return (
    <DropdownMenu>
      <DropdownMenuTrigger asChild>
        <Button
          variant="ghost"
          className={cn(
            "rounded-pill p-0 hover:bg-brand-tag",
            compact ? "size-9" : "h-9 gap-2 px-1.5",
          )}
        >
          <Avatar className="size-8">
            <AvatarFallback
              className={cn(
                "bg-gradient-to-br text-xs font-bold text-white",
                profile.avatarGradient,
              )}
            >
              {profile.initials}
            </AvatarFallback>
          </Avatar>
          {!compact && (
            <span className="hidden max-w-24 truncate text-sm font-medium text-brand-primary md:inline">
              {profile.name.split(" ")[0]}
            </span>
          )}
        </Button>
      </DropdownMenuTrigger>
      <DropdownMenuContent align="end" className="w-56">
        <DropdownMenuLabel className="font-normal">
          <div className="flex flex-col gap-1">
            <p className="text-sm font-semibold">{profile.name}</p>
            <p className="text-xs text-muted-foreground">{profile.email}</p>
            <p className="text-micro text-brand-muted">{profile.role}</p>
          </div>
        </DropdownMenuLabel>
        <DropdownMenuSeparator />
        <DropdownMenuGroup>
          <DropdownMenuItem asChild>
            <Link href={ROUTES.settings}>
              <User className="size-4" />
              Profile
            </Link>
          </DropdownMenuItem>
          <DropdownMenuItem asChild>
            <Link href={ROUTES.settings}>
              <Settings className="size-4" />
              Settings
            </Link>
          </DropdownMenuItem>
        </DropdownMenuGroup>
        <DropdownMenuSeparator />
        <DropdownMenuItem variant="destructive">
          <LogOut className="size-4" />
          Log out
        </DropdownMenuItem>
      </DropdownMenuContent>
    </DropdownMenu>
  );
}
