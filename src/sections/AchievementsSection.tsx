"use client";

import React from "react";
import { Award, CheckCircle2, Cpu, Flag, Layers } from "lucide-react";
import { ACHIEVEMENTS_DATA } from "@/data/achievements";
import { SectionHeader } from "@/components/SectionHeader";
import { StaggerCard, StaggerGrid } from "@/components/Reveal";
import { usePortfolioPreferences } from "@/hooks/usePortfolioPreferences";
import { cn, getLocalized } from "@/lib/utils";
import type { AchievementCategory } from "@/types/portfolio";

const CATEGORY_ICONS: Record<
  AchievementCategory,
  React.ComponentType<{ className?: string }>
> = {
  leadership: Flag,
  contribution: Layers,
  milestone: CheckCircle2,
  technical: Cpu,
  certification: Award,
};

export function AchievementsSection() {
  const { locale, t } = usePortfolioPreferences();

  return (
    <section
      id="achievements"
      className="theme-surface border-b border-[var(--border-subtle)] bg-[var(--bg-primary)] py-20 sm:py-24 lg:py-28"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeader
          eyebrow={t.achievements.eyebrow}
          title={t.achievements.title}
          subtitle={t.achievements.subtitle}
        />

        <StaggerGrid className="mt-14 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
          {ACHIEVEMENTS_DATA.map((item) => {
            const Icon = CATEGORY_ICONS[item.category];
            return (
              <StaggerCard key={item.id}>
                <article
                  className={cn(
                    "theme-surface flex h-full flex-col justify-between rounded-3xl border p-6 transition-all duration-300 hover:-translate-y-0.5 sm:p-7",
                    item.isPlaceholder
                      ? "border-dashed border-[var(--border-strong)] bg-[var(--bg-secondary)]"
                      : "border-[var(--border-subtle)] bg-[var(--bg-card)] hover:border-[var(--accent-border)]"
                  )}
                >
                  <div>
                    <div className="flex items-center justify-between gap-3">
                      <span className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-[var(--accent-border)] bg-[var(--accent-muted)] text-[var(--accent)]">
                        <Icon className="h-4 w-4" />
                      </span>

                      <span
                        className={cn(
                          "rounded-full px-3 py-1 text-[11px] font-semibold",
                          item.isPlaceholder
                            ? "border border-dashed border-[var(--border-strong)] text-[var(--text-secondary)]"
                            : "border border-[var(--accent-border)] bg-[var(--accent-muted)] text-[var(--accent)]"
                        )}
                      >
                        {getLocalized(item.statusLabel, locale)}
                      </span>
                    </div>

                    <p className="mt-5 text-xs font-semibold uppercase tracking-[0.14em] text-[var(--text-muted)]">
                      {getLocalized(item.categoryLabel, locale)}
                    </p>

                    <h3 className="mt-2 font-display text-lg font-bold leading-snug text-[var(--text-primary)]">
                      {getLocalized(item.title, locale)}
                    </h3>

                    <p className="mt-3 text-sm leading-relaxed text-[var(--text-secondary)]">
                      {getLocalized(item.description, locale)}
                    </p>
                  </div>
                </article>
              </StaggerCard>
            );
          })}
        </StaggerGrid>
      </div>
    </section>
  );
}
