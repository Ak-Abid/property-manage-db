import { cn } from "@/lib/utils";

export interface StatusPillStyle {
  dot?: string;
  bg: string;
  text: string;
}

export type StatusPillSize = "sm" | "md";

interface StatusPillProps<T extends string> {
  value: T;
  label: string;
  styles: Record<T, StatusPillStyle>;
  showDot?: boolean;
  size?: StatusPillSize;
  className?: string;
}

const SIZE_CLASSES: Record<StatusPillSize, string> = {
  sm: "px-2 py-0.5 text-[10px]",
  md: "px-2.5 py-0.5 text-xs",
};

export function StatusPill<T extends string>({
  value,
  label,
  styles,
  showDot = true,
  size = "md",
  className,
}: StatusPillProps<T>) {
  const style = styles[value];

  return (
    <span
      className={cn(
        "inline-flex items-center gap-1.5 rounded-pill font-medium whitespace-nowrap",
        SIZE_CLASSES[size],
        style.bg,
        style.text,
        className,
      )}
    >
      {showDot && style.dot && (
        <span className={cn("size-1.5 rounded-full", style.dot)} aria-hidden />
      )}
      {label}
    </span>
  );
}
