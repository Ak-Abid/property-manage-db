"use client";

import { AppLogo } from "@/components/shared/app-logo";
import { NavLink } from "@/components/shared/nav-link";
import type { ShellUnreadCounts } from "@/components/shared/shell-types";
import { useSidebar } from "@/components/shared/sidebar-provider";
import { UserMenu } from "@/components/shared/user-menu";
import { ScrollArea } from "@/components/ui/scroll-area";
import { Separator } from "@/components/ui/separator";
import {
  Sheet,
  SheetContent,
  SheetHeader,
  SheetTitle,
} from "@/components/ui/sheet";
import { MAIN_NAV_ITEMS, SECONDARY_NAV_ITEMS } from "@/lib/constants";
import { NAV_ICONS } from "@/lib/navigation";

interface MobileSidebarProps {
  unreadCounts: ShellUnreadCounts;
}

export function MobileSidebar({ unreadCounts }: MobileSidebarProps) {
  const { mobileOpen, setMobileOpen } = useSidebar();
  const close = () => setMobileOpen(false);

  return (
    <Sheet open={mobileOpen} onOpenChange={setMobileOpen}>
      <SheetContent side="left" className="w-[280px] gap-0 p-0 sm:max-w-[280px]">
        <SheetHeader className="border-b border-brand-border-subtle px-4 py-4">
          <SheetTitle className="sr-only">Navigation menu</SheetTitle>
          <AppLogo />
        </SheetHeader>

        <ScrollArea className="flex-1 px-3 py-4">
          <nav className="space-y-1" aria-label="Main navigation">
            {MAIN_NAV_ITEMS.map((item) => (
              <NavLink
                key={item.href}
                href={item.href}
                label={item.label}
                icon={NAV_ICONS[item.icon]}
                badge={
                  item.href === "/messages" ? unreadCounts.messages : undefined
                }
                onNavigate={close}
              />
            ))}
          </nav>

          <Separator className="my-4" />

          <nav className="space-y-1" aria-label="Secondary navigation">
            {SECONDARY_NAV_ITEMS.map((item) => (
              <NavLink
                key={item.href}
                href={item.href}
                label={item.label}
                icon={NAV_ICONS[item.icon]}
                badge={
                  item.href === "/notifications"
                    ? unreadCounts.notifications
                    : undefined
                }
                onNavigate={close}
              />
            ))}
          </nav>
        </ScrollArea>

        <div className="border-t border-brand-border-subtle p-4">
          <UserMenu compact />
        </div>
      </SheetContent>
    </Sheet>
  );
}
