import { formatPrice } from "@/lib/utils/formatPrice";
import { DollarSign, TrendingUp, Clock, CheckCircle } from "lucide-react";

interface EarningsCardProps {
  totalEarnings: number;
  pendingEarnings: number;
  paidEarnings: number;
  thisMonthEarnings: number;
}

export function EarningsCard({
  totalEarnings,
  pendingEarnings,
  paidEarnings,
  thisMonthEarnings,
}: EarningsCardProps) {
  return (
    <div className="space-y-4">
      <div className="card bg-gradient-to-br from-secondary-500 to-secondary-600 p-6 text-white">
        <div className="flex items-center gap-2">
          <DollarSign className="h-5 w-5 opacity-80" />
          <span className="text-sm opacity-80">Total Earnings</span>
        </div>
        <p className="mt-2 font-heading text-3xl font-bold">
          {formatPrice(totalEarnings)}
        </p>
        <div className="mt-3 flex items-center gap-1 text-xs opacity-80">
          <TrendingUp className="h-3 w-3" />
          <span>{formatPrice(thisMonthEarnings)} this month</span>
        </div>
      </div>

      <div className="grid grid-cols-2 gap-3">
        <div className="card p-4">
          <div className="flex items-center gap-2">
            <Clock className="h-4 w-4 text-yellow-500" />
            <span className="text-xs text-gray-500">Pending</span>
          </div>
          <p className="mt-1 text-lg font-bold">{formatPrice(pendingEarnings)}</p>
        </div>
        <div className="card p-4">
          <div className="flex items-center gap-2">
            <CheckCircle className="h-4 w-4 text-green-500" />
            <span className="text-xs text-gray-500">Paid</span>
          </div>
          <p className="mt-1 text-lg font-bold">{formatPrice(paidEarnings)}</p>
        </div>
      </div>
    </div>
  );
}
