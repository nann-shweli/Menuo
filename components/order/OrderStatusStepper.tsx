import { cn } from "@/lib/utils";
import { Check, Clock, ChefHat, Bell, CircleCheckBig } from "lucide-react";
import { OrderStatus } from "@/types";
import {
  ORDER_STATUS_LABELS,
  ORDER_STATUS_DESCRIPTIONS,
  ORDER_STATUS_STEPS,
} from "@/lib/constants";
import type { LucideIcon } from "lucide-react";

interface OrderStatusStepperProps {
  currentStatus: OrderStatus;
  className?: string;
}

const statusIcons: Record<OrderStatus, LucideIcon> = {
  [OrderStatus.PENDING]: Clock,
  [OrderStatus.ACCEPTED]: Check,
  [OrderStatus.PREPARING]: ChefHat,
  [OrderStatus.READY]: Bell,
  [OrderStatus.COMPLETED]: CircleCheckBig,
  [OrderStatus.CANCELLED]: Clock,
};

export default function OrderStatusStepper({
  currentStatus,
  className,
}: OrderStatusStepperProps) {
  const currentIndex = ORDER_STATUS_STEPS.indexOf(currentStatus);
  const isCancelled = currentStatus === OrderStatus.CANCELLED;

  return (
    <div className={cn("flex flex-col gap-0", className)}>
      {ORDER_STATUS_STEPS.map((status, index) => {
        const Icon = statusIcons[status];
        const isCompleted = !isCancelled && index < currentIndex;
        const isCurrent = !isCancelled && index === currentIndex;
        const isPending = !isCancelled && index > currentIndex;
        const isLast = index === ORDER_STATUS_STEPS.length - 1;

        return (
          <div key={status} className="flex gap-4">
            {/* Line + Circle */}
            <div className="flex flex-col items-center">
              <div
                className={cn(
                  "flex items-center justify-center h-10 w-10 rounded-full shrink-0 transition-all duration-500",
                  isCompleted &&
                    "bg-emerald-500 text-white shadow-sm shadow-emerald-500/30",
                  isCurrent &&
                    "bg-primary text-white shadow-md shadow-primary/30 ring-4 ring-primary/20",
                  isPending && "bg-border-light text-muted-light",
                  isCancelled && "bg-red-500/10 text-red-400"
                )}
              >
                {isCompleted ? (
                  <Check className="h-5 w-5" />
                ) : (
                  <Icon className="h-5 w-5" />
                )}
              </div>
              {!isLast && (
                <div
                  className={cn(
                    "w-0.5 h-12 transition-all duration-500",
                    isCompleted ? "bg-emerald-500" : "bg-border-light"
                  )}
                />
              )}
            </div>

            {/* Label + Description */}
            <div className="pt-2 pb-4">
              <h4
                className={cn(
                  "text-sm font-semibold transition-colors",
                  isCompleted && "text-emerald-600",
                  isCurrent && "text-foreground",
                  isPending && "text-muted-light",
                  isCancelled && "text-red-400"
                )}
              >
                {ORDER_STATUS_LABELS[status]}
              </h4>
              {(isCurrent || isCompleted) && (
                <p className="mt-0.5 text-xs text-muted">
                  {ORDER_STATUS_DESCRIPTIONS[status]}
                </p>
              )}
            </div>
          </div>
        );
      })}
    </div>
  );
}
