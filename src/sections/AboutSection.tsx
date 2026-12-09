"use client";

import React from "react";
import { Compass, Eye, Layers, Sparkles } from "lucide-react";
import { PROFILE_DATA } from "@/data/profile";
import { Reveal, StaggerCard, StaggerGrid } from "@/components/Reveal";
import { SectionHeader } from "@/components/SectionHeader";
import { usePortfolioPreferences } from "@/hooks/usePortfolioPreferences";
import { getLocalized } from "@/lib/utils";

export function AboutSection() {
  const { locale, t } = usePortfolioPreferences();
  const { about } = PROFILE_DATA;

  const narrativeBlocks = [
    {
      id: "intro",
      icon: Sparkles,
      label: t.about.introLabel,
      content: getLocalized(about.introduction, locale),
    },
    {
      id: "journey",
      icon: Layers,
      label: t.about.journeyLabel,
      content: getLocalized(about.careerJourney, locale),
    },
    {
      id: "philosophy",
      icon: Compass,
      label: t.about.philosophyLabel,
      content: getLocalized(about.leadershipPhilosophy, locale),
    },
    {
      id: "vision",
      icon: Eye,
      label: t.about.visionLabel,
      content: getLocalized(about.professionalVision, locale),
    },
  ];

  return (
    <section
      id="about"
      className="theme-surface border-b border-[var(--border-subtle)] bg-[var(--bg-secondary)] py-20 sm:py-24 lg:py-28"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid gap-12 lg:grid-cols-12 lg:gap-16">
          {/* Left Sticky Editorial Column */}
          <div className="lg:col-span-5">
            <div className="lg:sticky lg:top-28">
              <SectionHeader
                eyebrow={getLocalized(about.eyebrow, locale)}
                title={getLocalized(about.title, locale)}
                subtitle={getLocalized(about.subtitle, locale)}
              />

              <Reveal delay={0.12} className="mt-10">
                <h3 className="text-xs font-semibold uppercase tracking-[0.16em] text-[var(--text-muted)]">
                  {getLocalized(about.personalValues.title, locale)}
                </h3>
                <div className="mt-4 grid gap-3 sm:grid-cols-2 lg:grid-cols-1 xl:grid-cols-2">
                  {about.personalValues.items.map((value) => (
                    <div
                      key={value.title.en}
                      className="theme-surface rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-card)] p-4 transition-colors hover:border-[var(--accent-border)]"
                    >
                      <p className="font-display text-sm font-bold text-[var(--text-primary)]">
                        {getLocalized(value.title, locale)}
                      </p>
                      <p className="mt-1.5 text-xs leading-relaxed text-[var(--text-secondary)]">
                        {getLocalized(value.description, locale)}
                      </p>
                    </div>
                  ))}
                </div>
              </Reveal>
            </div>
          </div>

          {/* Right Narrative Cards */}
          <StaggerGrid className="grid gap-5 lg:col-span-7">
            {narrativeBlocks.map((block) => {
              const Icon = block.icon;
              return (
                <StaggerCard key={block.id}>
                  <article className="theme-surface group rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-card)] p-6 transition-all duration-300 hover:-translate-y-0.5 hover:border-[var(--accent-border)] sm:p-8">
                    <div className="flex items-center gap-3">
                      <span className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-[var(--accent-border)] bg-[var(--accent-muted)] text-[var(--accent)]">
                        <Icon className="h-4 w-4" />
                      </span>
                      <h3 className="font-display text-lg font-bold text-[var(--text-primary)]">
                        {block.label}
                      </h3>
                    </div>
                    <p className="mt-4 text-sm leading-relaxed text-[var(--text-secondary)] sm:text-base sm:leading-relaxed">
                      {block.content}
                    </p>
                  </article>
                </StaggerCard>
              );
            })}
          </StaggerGrid>
        </div>
      </div>
    </section>
  );
}
