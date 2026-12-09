"use client";

import React from "react";
import { Building2, Calendar, CheckCircle2, MapPin } from "lucide-react";
import { EXPERIENCE_DATA } from "@/data/experience";
import { Reveal } from "@/components/Reveal";
import { SectionHeader } from "@/components/SectionHeader";
import { usePortfolioPreferences } from "@/hooks/usePortfolioPreferences";
import { getLocalized, getLocalizedList } from "@/lib/utils";

export function ExperienceSection() {
  const { locale, t } = usePortfolioPreferences();

  return (
    <section
      id="experience"
      className="theme-surface border-b border-[var(--border-subtle)] bg-[var(--bg-primary)] py-20 sm:py-24 lg:py-28"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeader
          eyebrow={t.experience.eyebrow}
          title={t.experience.title}
          subtitle={t.experience.subtitle}
        />

        <div className="relative mt-14 space-y-8 before:absolute before:bottom-6 before:left-5 before:top-6 before:hidden before:w-px before:bg-[var(--border-strong)] md:before:block">
          {EXPERIENCE_DATA.map((item, idx) => (
            <Reveal key={item.id} delay={idx * 0.08}>
              <article className="relative md:pl-14">
                {/* Timeline Index Dot */}
                <div
                  aria-hidden="true"
                  className="absolute left-0 top-7 hidden h-10 w-10 items-center justify-center rounded-full border border-[var(--accent-border)] bg-[var(--bg-card)] font-display text-xs font-bold text-[var(--accent)] md:flex"
                >
                  0{item.order}
                </div>

                <div className="theme-surface rounded-3xl border border-[var(--border-subtle)] bg-[var(--bg-card)] p-6 shadow-[var(--shadow-card)] transition-colors hover:border-[var(--accent-border)] sm:p-8 lg:p-10">
                  <div className="flex flex-col justify-between gap-4 border-b border-[var(--border-subtle)] pb-6 lg:flex-row lg:items-start">
                    <div>
                      <span className="inline-flex items-center gap-2 rounded-full border border-[var(--accent-border)] bg-[var(--accent-muted)] px-3 py-1 text-xs font-semibold text-[var(--accent)]">
                        {getLocalized(item.roleTypeLabel, locale)}
                      </span>

                      <h3 className="mt-3 font-display text-2xl font-bold text-[var(--text-primary)] sm:text-3xl">
                        {getLocalized(item.role, locale)}
                      </h3>

                      <div className="mt-2 flex flex-wrap items-center gap-x-5 gap-y-2 text-sm text-[var(--text-secondary)]">
                        <span className="inline-flex items-center gap-2 font-semibold text-[var(--text-primary)]">
                          <Building2 className="h-4 w-4 text-[var(--accent)]" />
                          {item.company}
                        </span>
                        <span className="inline-flex items-center gap-1.5">
                          <MapPin className="h-4 w-4 text-[var(--text-muted)]" />
                          {getLocalized(item.location, locale)}
                        </span>
                      </div>
                    </div>

                    <div className="flex flex-col items-start gap-1.5 rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-secondary)] px-4 py-3 lg:items-end">
                      <span className="inline-flex items-center gap-2 text-sm font-bold text-[var(--text-primary)]">
                        <Calendar className="h-4 w-4 text-[var(--accent)]" />
                        <span>{getLocalized(item.duration, locale)}</span>
                      </span>
                      <span className="text-xs text-[var(--text-muted)]">
                        {getLocalized(item.periodLabel, locale)}
                      </span>
                    </div>
                  </div>

                  <p className="mt-6 text-sm leading-relaxed text-[var(--text-secondary)] sm:text-base">
                    {getLocalized(item.summary, locale)}
                  </p>

                  <div className="mt-6">
                    <h4 className="text-xs font-semibold uppercase tracking-[0.15em] text-[var(--text-muted)]">
                      {t.experience.responsibilitiesLabel}
                    </h4>
                    <ul className="mt-4 grid gap-3 sm:grid-cols-2">
                      {getLocalizedList(item.responsibilities, locale).map(
                        (resp) => (
                          <li
                            key={resp}
                            className="flex items-start gap-2.5 text-sm leading-relaxed text-[var(--text-secondary)]"
                          >
                            <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[var(--accent)]" />
                            <span>{resp}</span>
                          </li>
                        )
                      )}
                    </ul>
                  </div>

                  <div className="mt-6 flex flex-wrap gap-2 pt-2">
                    {getLocalizedList(item.focusAreas, locale).map((tag) => (
                      <span
                        key={tag}
                        className="rounded-full border border-[var(--border-subtle)] bg-[var(--bg-secondary)] px-3 py-1 text-xs font-medium text-[var(--text-secondary)]"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
