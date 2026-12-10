import { cn } from "@/lib/utils";

interface OnlineStatusDotProps {
  isOnline: boolean;
  className?: string;
}

export function OnlineStatusDot({ isOnline, className }: OnlineStatusDotProps) {
  return (
    <span
      aria-hidden
      className={cn(
        "absolute right-0 bottom-0 size-2.5 rounded-full border-2 border-card",
        isOnline ? "bg-green-400" : "bg-brand-border",
        className,
      )}
    />
  );
}
