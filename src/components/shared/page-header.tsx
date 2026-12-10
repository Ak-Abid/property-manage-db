import { cn } from "@/lib/utils";

interface PageHeaderProps {
  title: string;
  description?: string;
  icon?: React.ReactNode;
  actions?: React.ReactNode;
  headingLevel?: "h1" | "h2";
  className?: string;
}

export function PageHeader({
  title,
  description,
  icon,
  actions,
  headingLevel = "h2",
  className,
}: PageHeaderProps) {
  const Heading = headingLevel;

  return (
    <div
      className={cn(
        "mb-5 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between",
        className,
      )}
    >
      <div className="flex items-start gap-3">
        {icon}
        <div>
          <Heading className="text-xl font-bold tracking-tight">{title}</Heading>
          {description && (
            <p className="mt-0.5 text-sm text-muted-foreground">{description}</p>
          )}
        </div>
      </div>
      {actions && (
        <div className="flex flex-col gap-2 sm:flex-row sm:items-center">
          {actions}
        </div>
      )}
    </div>
  );
}
