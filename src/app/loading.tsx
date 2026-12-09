"use client";

import { usePortfolioPreferences } from "@/hooks/usePortfolioPreferences";

export default function Loading() {
  const { t } = usePortfolioPreferences();

  return (
    <div
      role="status"
      aria-live="polite"
      className="flex min-h-[70vh] flex-col items-center justify-center bg-[var(--bg-primary)] px-4 py-24"
    >
      <div className="flex items-center gap-3 rounded-full border border-[var(--border-subtle)] bg-[var(--bg-card)] px-5 py-3 shadow-[var(--shadow-card)]">
        <span className="h-2.5 w-2.5 animate-pulse rounded-full bg-[var(--accent)]" />
        <span className="font-display text-xs font-semibold tracking-[0.15em] uppercase text-[var(--text-secondary)]">
          {t.loading.label}
        </span>
      </div>
    </div>
  );
}
