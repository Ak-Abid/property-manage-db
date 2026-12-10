import Link from "next/link";
import { cn } from "@/lib/utils";
import { APP_NAME, ROUTES } from "@/lib/constants";

interface AppLogoProps {
  collapsed?: boolean;
  className?: string;
}

export function AppLogo({ collapsed = false, className }: AppLogoProps) {
  return (
    <Link
      href={ROUTES.dashboard}
      className={cn("flex items-center gap-3 overflow-hidden", className)}
    >
      <div className="flex size-9 shrink-0 items-center justify-center rounded-xl bg-brand-primary">
        <svg width="18" height="18" viewBox="0 0 18 18" fill="none" aria-hidden>
          <path
            d="M2 14L6.5 4L9 9.5L11.5 6L16 14"
            stroke="white"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      </div>
      {!collapsed && (
        <span className="truncate text-md font-semibold text-brand-primary">
          {APP_NAME}
        </span>
      )}
    </Link>
  );
}
