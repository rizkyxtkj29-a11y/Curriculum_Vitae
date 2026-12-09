"use client";

import React from "react";
import { GraduationCap } from "lucide-react";
import { EDUCATION_DATA } from "@/data/education";
import { SectionHeader } from "@/components/SectionHeader";
import { StaggerCard, StaggerGrid } from "@/components/Reveal";
import { usePortfolioPreferences } from "@/hooks/usePortfolioPreferences";
import { getLocalized } from "@/lib/utils";

export function EducationSection() {
  const { locale, t } = usePortfolioPreferences();

  return (
    <section
      id="education"
      className="theme-surface border-b border-[var(--border-subtle)] bg-[var(--bg-secondary)] py-20 sm:py-24 lg:py-28"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeader
          eyebrow={t.education.eyebrow}
          title={t.education.title}
          subtitle={t.education.subtitle}
        />

        <StaggerGrid className="mt-14 grid gap-6 md:grid-cols-2">
          {EDUCATION_DATA.map((edu) => (
            <StaggerCard key={edu.id}>
              <article className="theme-surface flex h-full flex-col justify-between rounded-3xl border border-[var(--border-subtle)] bg-[var(--bg-card)] p-7 transition-all duration-300 hover:-translate-y-0.5 hover:border-[var(--accent-border)] sm:p-8">
                <div>
                  <div className="flex items-start justify-between gap-4">
                    <span className="inline-flex h-11 w-11 items-center justify-center rounded-2xl border border-[var(--accent-border)] bg-[var(--accent-muted)] text-[var(--accent)]">
                      <GraduationCap className="h-5 w-5" />
                    </span>

                    <span className="rounded-full border border-[var(--border-subtle)] bg-[var(--bg-secondary)] px-3 py-1 text-[11px] font-medium text-[var(--text-secondary)]">
                      {getLocalized(edu.periodLabel, locale)}
                    </span>
                  </div>

                  <h3 className="mt-6 font-display text-2xl font-bold text-[var(--text-primary)]">
                    {edu.institution}
                  </h3>

                  <p className="mt-1.5 font-display text-base font-semibold text-[var(--accent)]">
                    {getLocalized(edu.program, locale)}
                  </p>

                  {edu.faculty ? (
                    <p className="mt-1 text-sm text-[var(--text-secondary)]">
                      {t.education.facultyLabel}:{" "}
                      {getLocalized(edu.faculty, locale)}
                    </p>
                  ) : null}

                  <p className="mt-4 text-sm leading-relaxed text-[var(--text-secondary)]">
                    {getLocalized(edu.description, locale)}
                  </p>
                </div>

                <div className="mt-6 rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-secondary)] p-4">
                  <p className="text-[11px] font-semibold uppercase tracking-[0.14em] text-[var(--text-muted)]">
                    {t.education.statusLabel}
                  </p>
                  <p className="mt-1 text-sm font-medium text-[var(--text-primary)]">
                    {getLocalized(edu.status, locale)}
                  </p>
                </div>
              </article>
            </StaggerCard>
          ))}
        </StaggerGrid>
      </div>
    </section>
  );
}
