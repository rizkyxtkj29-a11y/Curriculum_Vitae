"use client";

import React from "react";
import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import {
  ArrowDownRight,
  ArrowRight,
  Download,
  Mail,
  MapPin,
  MessageCircle,
} from "lucide-react";
import { GithubIcon, LinkedinIcon } from "@/components/BrandIcons";
import { PROFILE_DATA } from "@/data/profile";
import { SITE_CONFIG, SOCIAL_LINKS } from "@/data/site";
import { TextReveal } from "@/components/Reveal";
import { usePortfolioPreferences } from "@/hooks/usePortfolioPreferences";
import { getLocalized } from "@/lib/utils";

const SOCIAL_ICONS = {
  email: Mail,
  linkedin: LinkedinIcon,
  whatsapp: MessageCircle,
  github: GithubIcon,
} as const;

export function HeroSection() {
  const { locale, t } = usePortfolioPreferences();

  return (
    <section
      id="home"
      className="relative overflow-hidden border-b border-[var(--border-subtle)] bg-[var(--bg-primary)]"
    >
      {/* Subtle Background Decoration */}
      <div
        aria-hidden="true"
        className="bg-editorial-grid pointer-events-none absolute inset-0 opacity-75"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-36 right-0 h-[460px] w-[460px] rounded-full bg-[var(--accent)] opacity-[0.07] blur-[120px]"
      />

      <div className="relative mx-auto max-w-7xl px-4 pb-20 pt-14 sm:px-6 sm:pb-24 sm:pt-20 lg:px-8 lg:pb-28 lg:pt-24">
        <div className="grid items-center gap-12 lg:grid-cols-12 lg:gap-14">
          {/* Left Column: Editorial Identity */}
          <div className="lg:col-span-7">
            <motion.div
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.45 }}
              className="mb-6 flex flex-wrap items-center gap-3"
            >
              <span className="inline-flex items-center gap-2 rounded-full border border-[var(--accent-border)] bg-[var(--accent-muted)] px-3.5 py-1.5 text-xs font-semibold tracking-[0.12em] uppercase text-[var(--accent)]">
                <span className="h-2 w-2 rounded-full bg-[var(--accent)]" />
                {getLocalized(PROFILE_DATA.badge, locale)}
              </span>

              <a
                href={SITE_CONFIG.locationUrl}
                target="_blank"
                rel="noopener noreferrer"
                title={SITE_CONFIG.address}
                className="inline-flex items-center gap-1.5 rounded-full border border-[var(--border-subtle)] bg-[var(--bg-secondary)] px-3.5 py-1.5 text-xs font-medium text-[var(--text-secondary)] transition-colors hover:border-[var(--accent-border)] hover:text-[var(--accent)]"
              >
                <MapPin className="h-3.5 w-3.5 text-[var(--accent)]" />
                {getLocalized(PROFILE_DATA.location, locale)}
              </a>
            </motion.div>

            <motion.p
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.06 }}
              className="font-display text-base font-semibold tracking-wide text-[var(--text-secondary)] sm:text-lg"
            >
              {PROFILE_DATA.fullName}
            </motion.p>

            <h1 className="mt-3 font-display text-4xl font-extrabold leading-[1.06] tracking-tight text-[var(--text-primary)] sm:text-5xl lg:text-[3.65rem]">
              <TextReveal delay={0.12}>
                <span>{getLocalized(PROFILE_DATA.heroHeadline, locale)}</span>
              </TextReveal>
            </h1>

            <motion.p
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55, delay: 0.24 }}
              className="mt-6 max-w-2xl text-base leading-relaxed text-[var(--text-secondary)] sm:text-lg sm:leading-relaxed"
            >
              {getLocalized(PROFILE_DATA.heroSubheadline, locale)}
            </motion.p>

            {/* Primary Actions */}
            <motion.div
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55, delay: 0.32 }}
              className="mt-9 flex flex-wrap items-center gap-4"
            >
              <Link
                href="/#projects"
                className="group inline-flex items-center gap-2.5 rounded-full bg-[var(--accent)] px-6 py-3.5 text-sm font-bold text-[var(--accent-fg)] transition-all hover:-translate-y-0.5 hover:bg-[var(--accent-hover)]"
              >
                <span>{t.hero.exploreCta}</span>
                <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
              </Link>

              <a
                href={PROFILE_DATA.cvPath}
                download={PROFILE_DATA.cvFileName}
                className="inline-flex items-center gap-2.5 rounded-full border border-[var(--border-strong)] bg-[var(--bg-secondary)] px-6 py-3.5 text-sm font-semibold text-[var(--text-primary)] transition-all hover:-translate-y-0.5 hover:border-[var(--accent-border)] hover:text-[var(--accent)]"
              >
                <Download className="h-4 w-4" />
                <span>{t.hero.downloadCv}</span>
              </a>
            </motion.div>

            {/* Social Links & Pillars */}
            <motion.div
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55, delay: 0.4 }}
              className="mt-10 flex flex-col gap-6 border-t border-[var(--border-subtle)] pt-8 sm:flex-row sm:items-center sm:justify-between"
            >
              <div className="flex flex-wrap items-center gap-2.5">
                {SOCIAL_LINKS.map((item) => {
                  const Icon = SOCIAL_ICONS[item.id];
                  return (
                    <a
                      key={item.id}
                      href={item.href}
                      target={item.id === "email" ? undefined : "_blank"}
                      rel={item.id === "email" ? undefined : "noopener noreferrer"}
                      aria-label={item.label}
                      title={`${item.label}: ${item.displayValue}`}
                      className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-[var(--border-subtle)] bg-[var(--bg-secondary)] text-[var(--text-secondary)] transition-all hover:-translate-y-0.5 hover:border-[var(--accent-border)] hover:text-[var(--accent)]"
                    >
                      <Icon className="h-4 w-4" />
                    </a>
                  );
                })}
              </div>

              <div className="flex flex-wrap items-center gap-x-4 gap-y-1 text-xs font-medium text-[var(--text-secondary)]">
                {t.hero.pillars.map((pillar, idx) => (
                  <span key={pillar} className="inline-flex items-center gap-2">
                    {idx > 0 ? (
                      <span aria-hidden="true" className="text-[var(--text-muted)]">
                        /
                      </span>
                    ) : null}
                    <span>{pillar}</span>
                  </span>
                ))}
              </div>
            </motion.div>
          </div>

          {/* Right Column: Executive Portrait Visual */}
          <motion.div
            initial={{ opacity: 0, scale: 0.96, y: 16 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            transition={{ duration: 0.65, delay: 0.18, ease: [0.22, 1, 0.36, 1] }}
            className="lg:col-span-5"
          >
            <div className="theme-surface relative mx-auto max-w-md rounded-3xl border border-[var(--border-subtle)] bg-[var(--bg-card)] p-3 shadow-[var(--shadow-card)]">
              <div className="relative aspect-[6/7] overflow-hidden rounded-2xl bg-[var(--bg-secondary)]">
                <Image
                  src={PROFILE_DATA.profileImage.src}
                  alt={getLocalized(PROFILE_DATA.profileImage.alt, locale)}
                  fill
                  priority
                  sizes="(max-width: 768px) 92vw, (max-width: 1200px) 42vw, 440px"
                  className="object-cover object-top"
                />
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/20 via-transparent to-transparent"
                />
              </div>

              <div className="mt-3 flex items-center justify-between gap-3 rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-secondary)] px-4 py-3">
                <div>
                  <p className="font-display text-sm font-bold text-[var(--text-primary)]">
                    {PROFILE_DATA.fullName}
                  </p>
                  <p className="text-xs text-[var(--text-secondary)]">
                    {PROFILE_DATA.profileImage.isPlaceholder
                      ? t.hero.profilePlaceholderHint
                      : getLocalized(PROFILE_DATA.badge, locale)}
                  </p>
                </div>
                <Link
                  href="/#about"
                  aria-label={t.hero.scrollHint}
                  className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-[var(--border-subtle)] bg-[var(--bg-card)] text-[var(--text-primary)] transition-colors hover:border-[var(--accent-border)] hover:text-[var(--accent)]"
                >
                  <ArrowDownRight className="h-4 w-4" />
                </Link>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
