import { LucideIcon } from "lucide-react";
import { cn } from "@/lib/utils/cn";

interface AnalyticsCardProps {
  title: string;
  value: string;
  icon: LucideIcon;
  trend?: {
    value: number;
    isPositive: boolean;
  };
  className?: string;
}

export function AnalyticsCard({
  title,
  value,
  icon: Icon,
  trend,
  className,
}: AnalyticsCardProps) {
  return (
    <div className={cn("card p-4", className)}>
      <div className="flex items-center justify-between">
        <div className="rounded-xl bg-primary-50 p-2.5">
          <Icon className="h-5 w-5 text-primary-500" />
        </div>
        {trend && (
          <span
            className={cn(
              "text-xs font-medium",
              trend.isPositive ? "text-green-600" : "text-red-600"
            )}
          >
            {trend.isPositive ? "+" : ""}
            {trend.value}%
          </span>
        )}
      </div>
      <div className="mt-3">
        <p className="text-2xl font-bold text-gray-900">{value}</p>
        <p className="text-xs text-gray-500">{title}</p>
      </div>
    </div>
  );
}
