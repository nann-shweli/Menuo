import Link from "next/link";
import {
  QrCode,
  UtensilsCrossed,
  Clock,
  Sparkles,
  ArrowRight,
} from "lucide-react";
import { DEFAULT_RESTAURANT_ID } from "@/lib/constants";

export default function HomePage() {
  return (
    <div className="flex flex-col">
      {/* Hero Section */}
      <section className="relative overflow-hidden px-4 py-20 sm:py-28">
        {/* Background Gradient Orbs */}
        <div className="pointer-events-none absolute inset-0 overflow-hidden">
          <div className="absolute -top-40 -right-40 h-[500px] w-[500px] rounded-full bg-primary/10 blur-3xl" />
          <div className="absolute -bottom-40 -left-40 h-[400px] w-[400px] rounded-full bg-amber-400/10 blur-3xl" />
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 h-[300px] w-[300px] rounded-full bg-orange-300/5 blur-3xl" />
        </div>

        <div className="relative mx-auto max-w-3xl text-center">
          {/* Badge */}
          <div className="inline-flex items-center gap-2 rounded-full bg-primary-50 border border-primary/20 px-4 py-1.5 mb-8 animate-fade-in">
            <Sparkles className="h-3.5 w-3.5 text-primary" />
            <span className="text-xs font-semibold text-primary-dark">
              Smart Restaurant Ordering
            </span>
          </div>

          {/* Title */}
          <h1 className="text-4xl sm:text-5xl md:text-6xl font-extrabold text-foreground tracking-tight leading-[1.1] animate-fade-in-up">
            Order Your Favorite
            <br />
            <span className="bg-gradient-to-r from-primary via-amber-500 to-orange-400 bg-clip-text text-transparent">
              Food Effortlessly
            </span>
          </h1>

          {/* Subtitle */}
          <p className="mt-6 text-base sm:text-lg text-muted max-w-xl mx-auto animate-fade-in-up stagger-2">
            Scan the QR code at your table, browse the menu, customize your
            order, and enjoy — all from your phone.
          </p>

          {/* CTA Buttons */}
          <div className="mt-10 flex flex-col sm:flex-row items-center justify-center gap-3 animate-fade-in-up stagger-3">
            <Link
              href={`/menu/${DEFAULT_RESTAURANT_ID}`}
              className="inline-flex items-center gap-2 h-12 px-7 rounded-2xl bg-primary text-white font-semibold text-sm shadow-lg shadow-primary/30 hover:bg-primary-dark hover:shadow-xl hover:shadow-primary/40 active:scale-[0.98] transition-all duration-300"
            >
              Browse Menu
              <ArrowRight className="h-4 w-4" />
            </Link>
            <Link
              href={`/menu/${DEFAULT_RESTAURANT_ID}`}
              className="inline-flex items-center gap-2 h-12 px-7 rounded-2xl bg-surface border border-border text-foreground font-semibold text-sm hover:bg-surface-hover hover:border-muted-light active:scale-[0.98] transition-all duration-300"
            >
              <QrCode className="h-4 w-4" />
              Scan QR Code
            </Link>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="px-4 pb-20">
        <div className="mx-auto max-w-4xl">
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-5">
            {[
              {
                icon: QrCode,
                title: "Scan & Start",
                description:
                  "Just scan the QR code at your table to instantly access the full menu.",
                delay: "stagger-1",
              },
              {
                icon: UtensilsCrossed,
                title: "Customize & Order",
                description:
                  "Browse categories, add notes, and place your order with a single tap.",
                delay: "stagger-2",
              },
              {
                icon: Clock,
                title: "Track in Real-Time",
                description:
                  "Follow your order from kitchen to table with live status updates.",
                delay: "stagger-3",
              },
            ].map((feature) => (
              <div
                key={feature.title}
                className={`group relative flex flex-col items-center text-center p-6 rounded-2xl bg-surface border border-border hover:border-primary/20 hover:shadow-lg transition-all duration-300 animate-fade-in-up ${feature.delay}`}
              >
                <div className="flex items-center justify-center h-12 w-12 rounded-2xl bg-primary-50 text-primary mb-4 group-hover:bg-primary group-hover:text-white transition-colors duration-300">
                  <feature.icon className="h-6 w-6" />
                </div>
                <h3 className="text-base font-semibold text-foreground">
                  {feature.title}
                </h3>
                <p className="mt-2 text-sm text-muted leading-relaxed">
                  {feature.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
