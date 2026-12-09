"use client";

import React from "react";
import { Briefcase, Check, Cpu, ShieldCheck, Users } from "lucide-react";
import { EXPERTISE_CATEGORIES } from "@/data/expertise";
import { SectionHeader } from "@/components/SectionHeader";
import { StaggerCard, StaggerGrid } from "@/components/Reveal";
import { usePortfolioPreferences } from "@/hooks/usePortfolioPreferences";
import { getLocalized } from "@/lib/utils";
import type { ExpertiseIconKey } from "@/types/portfolio";

const CATEGORY_ICONS: Record<ExpertiseIconKey, React.ComponentType<{ className?: string }>> = {
  users: Users,
  cpu: Cpu,
  briefcase: Briefcase,
  shieldCheck: ShieldCheck,
};

export function ExpertiseSection() {
  const { locale, t } = usePortfolioPreferences();

  return (
    <section
      id="expertise"
      className="theme-surface border-b border-[var(--border-subtle)] bg-[var(--bg-secondary)] py-20 sm:py-24 lg:py-28"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeader
          eyebrow={t.expertise.eyebrow}
          title={t.expertise.title}
          subtitle={t.expertise.subtitle}
        />

        <StaggerGrid className="mt-14 grid gap-6 md:grid-cols-2">
          {EXPERTISE_CATEGORIES.map((category, idx) => {
            const Icon = CATEGORY_ICONS[category.icon];
            return (
              <StaggerCard key={category.id}>
                <article className="theme-surface group relative flex h-full flex-col justify-between rounded-3xl border border-[var(--border-subtle)] bg-[var(--bg-card)] p-7 transition-all duration-300 hover:-translate-y-1 hover:border-[var(--accent-border)] hover:shadow-[var(--shadow-card)] sm:p-8">
                  <div>
                    <div className="flex items-start justify-between gap-4">
                      <span className="inline-flex h-12 w-12 items-center justify-center rounded-2xl border border-[var(--accent-border)] bg-[var(--accent-muted)] text-[var(--accent)] transition-transform duration-300 group-hover:scale-105">
                        <Icon className="h-5 w-5" />
                      </span>
                      <span className="font-display text-xs font-bold tracking-[0.16em] text-[var(--text-muted)]">
                        0{idx + 1}
                      </span>
                    </div>

                    <h3 className="mt-6 font-display text-xl font-bold text-[var(--text-primary)] sm:text-2xl">
                      {getLocalized(category.title, locale)}
                    </h3>

                    <p className="mt-3 text-sm leading-relaxed text-[var(--text-secondary)]">
                      {getLocalized(category.summary, locale)}
                    </p>
                  </div>

                  <ul className="mt-7 grid grid-cols-1 gap-2.5 border-t border-[var(--border-subtle)] pt-6 sm:grid-cols-2">
                    {category.skills.map((skill) => (
                      <li
                        key={skill.en}
                        className="flex items-center gap-2.5 rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-secondary)] px-3.5 py-2.5 text-sm font-medium text-[var(--text-primary)] transition-colors group-hover:border-[var(--border-strong)]"
                      >
                        <Check className="h-3.5 w-3.5 shrink-0 text-[var(--accent)]" />
                        <span>{getLocalized(skill, locale)}</span>
                      </li>
                    ))}
                  </ul>
                </article>
              </StaggerCard>
            );
          })}
        </StaggerGrid>
      </div>
    </section>
  );
}
