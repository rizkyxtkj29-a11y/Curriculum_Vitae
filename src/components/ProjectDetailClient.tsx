"use client";

import React from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowLeft, ArrowUpRight, CheckCircle2, Info } from "lucide-react";
import { PROJECTS_DATA } from "@/data/projects";
import { Reveal } from "@/components/Reveal";
import { usePortfolioPreferences } from "@/hooks/usePortfolioPreferences";
import { getLocalized, getLocalizedList } from "@/lib/utils";
import type { ProjectItem } from "@/types/portfolio";

export function ProjectDetailClient({ project }: { project: ProjectItem }) {
  const { locale, t } = usePortfolioPreferences();

  const otherProjects = PROJECTS_DATA.filter((p) => p.slug !== project.slug);

  return (
    <article className="bg-[var(--bg-primary)] py-14 sm:py-20 lg:py-24">
      <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
        {/* Back Link */}
        <Reveal>
          <Link
            href="/#projects"
            className="inline-flex items-center gap-2 rounded-full border border-[var(--border-subtle)] bg-[var(--bg-secondary)] px-4 py-2 text-xs font-semibold text-[var(--text-secondary)] transition-colors hover:border-[var(--accent-border)] hover:text-[var(--accent)]"
          >
            <ArrowLeft className="h-3.5 w-3.5" />
            <span>{t.caseStudy.backToProjects}</span>
          </Link>
        </Reveal>

        {/* Header */}
        <Reveal delay={0.06} className="mt-8">
          <div className="flex flex-wrap items-center gap-2.5">
            <span className="rounded-full border border-[var(--accent-border)] bg-[var(--accent-muted)] px-3.5 py-1 text-xs font-semibold text-[var(--accent)]">
              {getLocalized(project.category, locale)}
            </span>
            <span className="rounded-full border border-[var(--border-subtle)] bg-[var(--bg-secondary)] px-3.5 py-1 text-xs font-medium text-[var(--text-secondary)]">
              {getLocalized(project.ownershipLabel, locale)}
            </span>
          </div>

          <h1 className="mt-5 font-display text-4xl font-extrabold tracking-tight text-[var(--text-primary)] sm:text-5xl">
            {project.name}
          </h1>

          <p className="mt-4 max-w-3xl text-base leading-relaxed text-[var(--text-secondary)] sm:text-lg">
            {getLocalized(project.shortDescription, locale)}
          </p>

          <div className="mt-7 flex flex-wrap items-center gap-4">
            <a
              href={project.websiteUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-full bg-[var(--accent)] px-6 py-3 text-sm font-bold text-[var(--accent-fg)] transition-all hover:-translate-y-0.5 hover:bg-[var(--accent-hover)]"
            >
              <span>{t.caseStudy.visitLiveSite}</span>
              <ArrowUpRight className="h-4 w-4" />
            </a>
            <span className="text-xs font-medium text-[var(--text-muted)]">
              {getLocalized(project.affiliation, locale)}
            </span>
          </div>
        </Reveal>

        {/* Visual Showcase */}
        <Reveal delay={0.12} className="mt-10">
          <div className="overflow-hidden rounded-3xl border border-[var(--border-subtle)] bg-[var(--bg-card)] p-3 shadow-[var(--shadow-card)]">
            <div className="relative aspect-[16/10] w-full overflow-hidden rounded-2xl bg-[var(--bg-secondary)]">
              <Image
                src={project.thumbnail.src}
                alt={getLocalized(project.thumbnail.alt, locale)}
                fill
                priority
                sizes="(max-width: 1024px) 100vw, 960px"
                className="object-cover object-top"
              />
            </div>
          </div>
        </Reveal>

        {/* Ownership Clarification Notice */}
        <Reveal delay={0.14} className="mt-8">
          <div className="flex items-start gap-3 rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-secondary)] p-4 text-xs leading-relaxed text-[var(--text-secondary)]">
            <Info className="mt-0.5 h-4 w-4 shrink-0 text-[var(--accent)]" />
            <span>{getLocalized(project.caseStudy.ownershipClarification, locale)}</span>
          </div>
        </Reveal>

        {/* Case Study Sections */}
        <div className="mt-12 grid gap-8 md:grid-cols-12">
          <div className="space-y-6 md:col-span-8">
            <Reveal delay={0.16}>
              <section className="rounded-3xl border border-[var(--border-subtle)] bg-[var(--bg-card)] p-6 sm:p-8">
                <h2 className="font-display text-xl font-bold text-[var(--text-primary)]">
                  {t.caseStudy.overviewTitle}
                </h2>
                <p className="mt-3 text-sm leading-relaxed text-[var(--text-secondary)] sm:text-base">
                  {getLocalized(project.caseStudy.overview, locale)}
                </p>
              </section>
            </Reveal>

            <Reveal delay={0.18}>
              <section className="rounded-3xl border border-[var(--border-subtle)] bg-[var(--bg-card)] p-6 sm:p-8">
                <h2 className="font-display text-xl font-bold text-[var(--text-primary)]">
                  {t.caseStudy.contextTitle}
                </h2>
                <p className="mt-3 text-sm leading-relaxed text-[var(--text-secondary)] sm:text-base">
                  {getLocalized(project.caseStudy.scopeAndContext, locale)}
                </p>
              </section>
            </Reveal>

            <Reveal delay={0.2}>
              <section className="rounded-3xl border border-[var(--border-subtle)] bg-[var(--bg-card)] p-6 sm:p-8">
                <h2 className="font-display text-xl font-bold text-[var(--text-primary)]">
                  {t.caseStudy.architectureTitle}
                </h2>
                <p className="mt-3 text-sm leading-relaxed text-[var(--text-secondary)] sm:text-base">
                  {getLocalized(project.caseStudy.leadershipAndArchitecture, locale)}
                </p>
              </section>
            </Reveal>
          </div>

          <div className="space-y-6 md:col-span-4">
            <Reveal delay={0.22}>
              <aside className="rounded-3xl border border-[var(--border-subtle)] bg-[var(--bg-card)] p-6">
                <h2 className="font-display text-lg font-bold text-[var(--text-primary)]">
                  {t.caseStudy.capabilitiesTitle}
                </h2>
                <ul className="mt-4 space-y-3">
                  {getLocalizedList(project.caseStudy.keyCapabilities, locale).map(
                    (cap) => (
                      <li
                        key={cap}
                        className="flex items-start gap-2.5 text-sm leading-relaxed text-[var(--text-secondary)]"
                      >
                        <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[var(--accent)]" />
                        <span>{cap}</span>
                      </li>
                    )
                  )}
                </ul>

                <div className="mt-6 border-t border-[var(--border-subtle)] pt-5">
                  <h3 className="text-xs font-semibold uppercase tracking-[0.14em] text-[var(--text-muted)]">
                    {t.caseStudy.stackTitle}
                  </h3>
                  <div className="mt-3 flex flex-wrap gap-2">
                    {getLocalizedList(project.techStack, locale).map((tech) => (
                      <span
                        key={tech}
                        className="rounded-full border border-[var(--border-subtle)] bg-[var(--bg-secondary)] px-3 py-1 text-xs font-medium text-[var(--text-primary)]"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>
              </aside>
            </Reveal>
          </div>
        </div>

        {/* More Projects */}
        <Reveal delay={0.24} className="mt-16 border-t border-[var(--border-subtle)] pt-12">
          <h2 className="font-display text-2xl font-bold text-[var(--text-primary)]">
            {t.caseStudy.otherProjectsTitle}
          </h2>
          <div className="mt-6 grid gap-6 sm:grid-cols-2">
            {otherProjects.map((other) => (
              <Link
                key={other.slug}
                href={`/projects/${other.slug}`}
                className="theme-surface group rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-card)] p-6 transition-all hover:-translate-y-0.5 hover:border-[var(--accent-border)]"
              >
                <span className="text-xs font-semibold text-[var(--accent)]">
                  {getLocalized(other.category, locale)}
                </span>
                <h3 className="mt-2 font-display text-xl font-bold text-[var(--text-primary)] group-hover:text-[var(--accent)]">
                  {other.name}
                </h3>
                <p className="mt-2 text-sm text-[var(--text-secondary)]">
                  {getLocalized(other.shortDescription, locale)}
                </p>
              </Link>
            ))}
          </div>
        </Reveal>
      </div>
    </article>
  );
}
