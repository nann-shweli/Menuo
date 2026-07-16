"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { ArrowLeft, ShoppingBag, Send } from "lucide-react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { useCartStore } from "@/store/cart-store";
import { formatPrice, cn, generateOrderId } from "@/lib/utils";
import Button from "@/components/ui/Button";
import EmptyState from "@/components/ui/EmptyState";
import { DEFAULT_RESTAURANT_ID } from "@/lib/constants";

// ─── Form Schema ────────────────────────────────────────────────

const checkoutSchema = z.object({
  tableNumber: z
    .string()
    .min(1, "Table number is required")
    .regex(/^\d+$/, "Must be a valid number")
    .transform(Number)
    .refine((n) => n >= 1 && n <= 100, "Table number must be between 1 and 100"),
  specialInstructions: z.string().max(500, "Maximum 500 characters").optional(),
});

type CheckoutFormData = z.input<typeof checkoutSchema>;

export default function CheckoutPage() {
  const router = useRouter();
  const items = useCartStore((s) => s.items);
  const totalPrice = useCartStore((s) => s.getTotalPrice());
  const clearCart = useCartStore((s) => s.clearCart);
  const [isSubmitting, setIsSubmitting] = useState(false);

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<CheckoutFormData>({
    resolver: zodResolver(checkoutSchema),
    defaultValues: {
      tableNumber: "",
      specialInstructions: "",
    },
  });

  if (items.length === 0) {
    return (
      <div className="mx-auto max-w-2xl px-4 py-12">
        <EmptyState
          icon={ShoppingBag}
          title="Nothing to checkout"
          description="Add items to your cart before proceeding to checkout."
          action={
            <Link href={`/menu/${DEFAULT_RESTAURANT_ID}`}>
              <Button variant="primary" icon={ArrowLeft}>
                Browse Menu
              </Button>
            </Link>
          }
        />
      </div>
    );
  }

  const onSubmit = async (_data: CheckoutFormData) => {
    setIsSubmitting(true);

    // Simulate API call
    await new Promise((resolve) => setTimeout(resolve, 1500));

    const orderId = generateOrderId();
    clearCart();
    router.push(`/orders/${orderId}`);
  };

  return (
    <div className="mx-auto max-w-2xl px-4 py-6 pb-8">
      {/* Header */}
      <div className="flex items-center gap-3 mb-6 animate-fade-in">
        <Link
          href="/cart"
          className="flex items-center justify-center h-9 w-9 rounded-xl border border-border text-muted hover:text-foreground hover:bg-surface-hover transition-colors"
          aria-label="Back to cart"
        >
          <ArrowLeft className="h-4 w-4" />
        </Link>
        <h1 className="text-xl font-bold text-foreground">Checkout</h1>
      </div>

      <form onSubmit={handleSubmit(onSubmit)} className="space-y-5">
        {/* Order Summary */}
        <div className="rounded-2xl bg-surface border border-border p-4 animate-fade-in stagger-1">
          <h2 className="text-sm font-semibold text-foreground mb-3">
            Order Summary
          </h2>
          <div className="space-y-2.5">
            {items.map((item) => (
              <div
                key={item.food.id}
                className="flex items-center justify-between text-sm"
              >
                <div className="flex items-center gap-2 min-w-0">
                  <span className="shrink-0 flex items-center justify-center h-5 w-5 rounded-md bg-primary-50 text-primary text-xs font-bold">
                    {item.quantity}
                  </span>
                  <span className="text-foreground truncate">
                    {item.food.name}
                  </span>
                </div>
                <span className="shrink-0 font-medium text-foreground ml-3">
                  {formatPrice(item.food.price * item.quantity)}
                </span>
              </div>
            ))}
          </div>
          <div className="border-t border-border-light mt-3 pt-3 flex items-center justify-between">
            <span className="text-base font-bold text-foreground">Total</span>
            <span className="text-lg font-bold text-primary">
              {formatPrice(totalPrice)}
            </span>
          </div>
        </div>

        {/* Table Number */}
        <div className="animate-fade-in stagger-2">
          <label
            htmlFor="tableNumber"
            className="block text-sm font-semibold text-foreground mb-1.5"
          >
            Table Number <span className="text-error">*</span>
          </label>
          <input
            id="tableNumber"
            type="text"
            inputMode="numeric"
            {...register("tableNumber")}
            placeholder="e.g. 5"
            className={cn(
              "w-full h-12 px-4 rounded-xl border bg-surface text-base text-foreground",
              "placeholder:text-muted-light",
              "transition-all duration-200",
              "focus:outline-none focus:ring-2 focus:ring-primary/30 focus:border-primary",
              errors.tableNumber
                ? "border-error focus:ring-error/30 focus:border-error"
                : "border-border hover:border-muted-light"
            )}
          />
          {errors.tableNumber && (
            <p className="mt-1.5 text-xs text-error font-medium">
              {errors.tableNumber.message}
            </p>
          )}
        </div>

        {/* Special Instructions */}
        <div className="animate-fade-in stagger-3">
          <label
            htmlFor="specialInstructions"
            className="block text-sm font-semibold text-foreground mb-1.5"
          >
            Special Instructions{" "}
            <span className="text-muted font-normal">(optional)</span>
          </label>
          <textarea
            id="specialInstructions"
            {...register("specialInstructions")}
            placeholder="Any allergies or special requests..."
            rows={3}
            className={cn(
              "w-full resize-none px-4 py-3 rounded-xl border border-border bg-surface text-sm text-foreground",
              "placeholder:text-muted-light",
              "transition-all duration-200",
              "focus:outline-none focus:ring-2 focus:ring-primary/30 focus:border-primary",
              "hover:border-muted-light",
              errors.specialInstructions &&
                "border-error focus:ring-error/30 focus:border-error"
            )}
          />
          {errors.specialInstructions && (
            <p className="mt-1.5 text-xs text-error font-medium">
              {errors.specialInstructions.message}
            </p>
          )}
        </div>

        {/* Submit */}
        <div className="pt-2 animate-fade-in stagger-4">
          <Button
            type="submit"
            fullWidth
            size="lg"
            icon={Send}
            loading={isSubmitting}
          >
            {isSubmitting ? "Placing Order..." : "Place Order"}
          </Button>
        </div>
      </form>
    </div>
  );
}
