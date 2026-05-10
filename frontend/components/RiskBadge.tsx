import { cn } from "@/lib/utils";
import type { RiskLevel } from "@/lib/types";

const styles: Record<RiskLevel, string> = {
  low: "bg-teal-50 text-teal-700 ring-teal-200",
  moderate: "bg-amber-50 text-amber-700 ring-amber-200",
  high: "bg-rose-50 text-rose-700 ring-rose-200"
};

export function RiskBadge({ level }: { level: RiskLevel }) {
  return (
    <span
      className={cn(
        "inline-flex items-center rounded-full px-3 py-1 text-xs font-semibold uppercase tracking-normal ring-1",
        styles[level]
      )}
    >
      {level} risk
    </span>
  );
}
