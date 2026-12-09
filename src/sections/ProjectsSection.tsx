"use client";

import React, { useMemo, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight, BookOpen, FolderKanban, Info } from "lucide-react";
import { PROJECTS_DATA } from "@/data/projects";
import { Reveal } from "@/components/Reveal";
import { SectionHeader } from "@/components/SectionHeader";
import { usePortfolioPreferences } from "@/hooks/usePortfolioPreferences";
import { cn, getLocalized, getLocalizedList } from "@/lib/utils";
import type { ProjectOwnershipType } from "@/types/portfolio";

type ProjectFilter = "all" | ProjectOwnershipType;

export function ProjectsSection() {
  const { locale, t } = usePortfolioPreferences();
  const [activeFilter, setActiveFilter] = useState<ProjectFilter>("all");

  const filteredProjects = useMemo(() => {
    if (activeFilter === "all") return PROJECTS_DATA;
    return PROJECTS_DATA.filter((project) => project.ownershipType === activeFilter);
  }, [activeFilter]);

  const filters: Array<{ key: ProjectFilter; label: string }> = [
    { key: "all", label: t.projects.filters.all },
    { key: "led", label: t.projects.filters.led },
    { key: "company", label: t.projects.filters.company },
    { key: "owned", label: t.projects.filters.owned },
  ];

  return (
    <section
      id="projects"
      className="theme-surface border-b border-[var(--border-subtle)] bg-[var(--bg-primary)] py-20 sm:py-24 lg:py-28"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col justify-between gap-8 lg:flex-row lg:items-end">
          <SectionHeader
            eyebrow={t.projects.eyebrow}
            title={t.projects.title}
            subtitle={t.projects.subtitle}
          />

          {/* Ownership Filter Tabs */}
          <Reveal delay={0.1}>
            <div
              role="tablist"
              aria-label={t.projects.filterAria}
              className="flex flex-wrap gap-2"
            >
              {filters.map((filter) => {
                const isSelected = activeFilter === filter.key;
                return (
                  <button
                    key={filter.key}
                    type="button"
                    role="tab"
                    aria-selected={isSelected}
                    onClick={() => setActiveFilter(filter.key)}
                    className={cn(
                      "rounded-full border px-4 py-2 text-xs font-semibold transition-all",
                      isSelected
                        ? "border-[var(--accent)] bg-[var(--accent)] text-[var(--accent-fg)]"
                        : "border-[var(--border-subtle)] bg-[var(--bg-secondary)] text-[var(--text-secondary)] hover:border-[var(--accent-border)] hover:text-[var(--text-primary)]"
                    )}
                  >
                    {filter.label}
                  </button>
                );
              })}
            </div>
          </Reveal>
        </div>

        {/* Role Transparency Note */}
        <Reveal delay={0.12} className="mt-8">
          <div className="inline-flex items-center gap-2.5 rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-secondary)] px-4 py-2.5 text-xs text-[var(--text-secondary)]">
            <Info className="h-4 w-4 shrink-0 text-[var(--accent)]" />
            <span>{t.projects.ownershipBanner}</span>
          </div>
        </Reveal>

        {/* Project Cards Grid */}
        {filteredProjects.length === 0 ? (
          <Reveal className="mt-10">
            <div className="rounded-3xl border border-dashed border-[var(--border-strong)] bg-[var(--bg-secondary)] p-10 text-center">
              <FolderKanban className="mx-auto h-8 w-8 text-[var(--accent)]" />
              <p className="mx-auto mt-3 max-w-xl text-sm leading-relaxed text-[var(--text-secondary)]">
                {t.projects.emptyOwnedNotice}
              </p>
            </div>
          </Reveal>
        ) : (
          <div className="mt-12 grid gap-8 lg:grid-cols-3">
            {filteredProjects.map((project, idx) => (
              <Reveal key={project.slug} delay={idx * 0.08} className="flex">
                <article className="theme-surface group flex w-full flex-col overflow-hidden rounded-3xl border border-[var(--border-subtle)] bg-[var(--bg-card)] shadow-[var(--shadow-card)] transition-all duration-300 hover:-translate-y-1 hover:border-[var(--accent-border)]">
                  {/* Thumbnail */}
                  <div className="relative aspect-[16/10] w-full overflow-hidden border-b border-[var(--border-subtle)] bg-[var(--bg-secondary)]">
                    <Image
                      src={project.thumbnail.src}
                      alt={getLocalized(project.thumbnail.alt, locale)}
                      fill
                      sizes="(max-width: 1024px) 100vw, 33vw"
                      className="object-cover object-top transition-transform duration-500 group-hover:scale-[1.03]"
                    />
                  </div>

                  {/* Body */}
                  <div className="flex flex-1 flex-col justify-between p-6 sm:p-7">
                    <div>
                      <div className="flex flex-wrap items-center gap-2">
                        <span className="rounded-full border border-[var(--accent-border)] bg-[var(--accent-muted)] px-3 py-1 text-[11px] font-semibold text-[var(--accent)]">
                          {getLocalized(project.category, locale)}
                        </span>
                        <span className="rounded-full border border-[var(--border-subtle)] bg-[var(--bg-secondary)] px-3 py-1 text-[11px] font-medium text-[var(--text-secondary)]">
                          {getLocalized(project.ownershipLabel, locale)}
                        </span>
                      </div>

                      <h3 className="mt-4 font-display text-2xl font-bold text-[var(--text-primary)]">
                        {project.name}
                      </h3>

                      <p className="mt-2.5 text-sm leading-relaxed text-[var(--text-secondary)]">
                        {getLocalized(project.shortDescription, locale)}
                      </p>

                      {/* Role & Contribution */}
                      <div className="mt-5 rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-secondary)] p-4">
                        <p className="text-[11px] font-semibold uppercase tracking-[0.14em] text-[var(--text-muted)]">
                          {t.projects.roleLabel}
                        </p>
                        <p className="mt-1.5 text-xs leading-relaxed text-[var(--text-secondary)]">
                          {getLocalized(project.roleAndContribution, locale)}
                        </p>
                        <div className="mt-3 flex flex-wrap gap-1.5">
                          {getLocalizedList(project.contributionAreas, locale).map(
                            (area) => (
                              <span
                                key={area}
                                className="rounded-md bg-[var(--bg-card)] px-2 py-0.5 text-[11px] font-medium text-[var(--text-primary)]"
                              >
                                {area}
                              </span>
                            )
                          )}
                        </div>
                      </div>

                      {/* Tech Stack */}
                      <div className="mt-5">
                        <p className="text-[11px] font-semibold uppercase tracking-[0.14em] text-[var(--text-muted)]">
                          {t.projects.stackLabel}
                        </p>
                        <div className="mt-2 flex flex-wrap gap-1.5">
                          {getLocalizedList(project.techStack, locale).map((tech) => (
                            <span
                              key={tech}
                              className="rounded-full border border-[var(--border-subtle)] px-2.5 py-1 text-[11px] font-medium text-[var(--text-secondary)]"
                            >
                              {tech}
                            </span>
                          ))}
                        </div>
                      </div>
                    </div>

                    {/* Actions */}
                    <div className="mt-7 grid grid-cols-2 gap-3 border-t border-[var(--border-subtle)] pt-5">
                      <a
                        href={project.websiteUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center justify-center gap-1.5 rounded-full border border-[var(--border-strong)] bg-[var(--bg-secondary)] px-4 py-2.5 text-xs font-semibold text-[var(--text-primary)] transition-colors hover:border-[var(--accent-border)] hover:text-[var(--accent)]"
                      >
                        <span>{t.projects.viewProject}</span>
                        <ArrowUpRight className="h-3.5 w-3.5" />
                      </a>

                      <Link
                        href={`/projects/${project.slug}`}
                        className="inline-flex items-center justify-center gap-1.5 rounded-full bg-[var(--accent)] px-4 py-2.5 text-xs font-bold text-[var(--accent-fg)] transition-colors hover:bg-[var(--accent-hover)]"
                      >
                        <BookOpen className="h-3.5 w-3.5" />
                        <span>{t.projects.viewCaseStudy}</span>
                      </Link>
                    </div>
                  </div>
                </article>
              </Reveal>
            ))}
          </div>
        )}
      </div>
    </section>
  );
}
