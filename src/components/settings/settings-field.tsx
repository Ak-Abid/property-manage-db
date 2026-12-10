import { Input } from "@/components/ui/input";
import { cn } from "@/lib/utils";

interface SettingsFieldProps {
  id: string;
  label: string;
  description?: string;
  value: string;
  onChange?: (value: string) => void;
  type?: string;
  readOnly?: boolean;
  className?: string;
}

export function SettingsField({
  id,
  label,
  description,
  value,
  onChange,
  type = "text",
  readOnly = false,
  className,
}: SettingsFieldProps) {
  return (
    <div className={cn("space-y-2", className)}>
      <label htmlFor={id} className="text-sm font-medium text-foreground">
        {label}
      </label>
      {description && (
        <p className="text-xs text-muted-foreground">{description}</p>
      )}
      <Input
        id={id}
        type={type}
        value={value}
        readOnly={readOnly}
        onChange={
          onChange
            ? (event) => onChange(event.target.value)
            : undefined
        }
        className={cn(
          "h-9 rounded-xl border-brand-border bg-card",
          readOnly && "cursor-default bg-brand-bg/60 text-muted-foreground",
        )}
      />
    </div>
  );
}

interface SettingsSelectProps {
  id: string;
  label: string;
  description?: string;
  value: string;
  onChange: (value: string) => void;
  options: readonly { value: string; label: string }[];
}

export function SettingsSelect({
  id,
  label,
  description,
  value,
  onChange,
  options,
}: SettingsSelectProps) {
  return (
    <div className="space-y-2">
      <label htmlFor={id} className="text-sm font-medium text-foreground">
        {label}
      </label>
      {description && (
        <p className="text-xs text-muted-foreground">{description}</p>
      )}
      <select
        id={id}
        value={value}
        onChange={(event) => onChange(event.target.value)}
        className="flex h-9 w-full rounded-xl border border-brand-border bg-card px-3 text-sm text-foreground outline-none transition-colors focus-visible:border-ring focus-visible:ring-3 focus-visible:ring-ring/50"
      >
        {options.map((option) => (
          <option key={option.value} value={option.value}>
            {option.label}
          </option>
        ))}
      </select>
    </div>
  );
}
