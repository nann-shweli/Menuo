import { UtensilsCrossed } from "lucide-react";

export default function Footer() {
  return (
    <footer className="mt-auto border-t border-border-light bg-surface">
      <div className="mx-auto max-w-5xl px-4 py-6">
        <div className="flex flex-col sm:flex-row items-center justify-between gap-3">
          {/* Branding */}
          <div className="flex items-center gap-2 text-muted">
            <UtensilsCrossed className="h-4 w-4 text-primary" />
            <span className="text-sm">
              Powered by{" "}
              <span className="font-semibold text-foreground">
                Menu<span className="text-primary">o</span>
              </span>
            </span>
          </div>

          {/* Copyright */}
          <p className="text-xs text-muted-light">
            © {new Date().getFullYear()} Menuo. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
}
