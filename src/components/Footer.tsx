"use client";

import React, { useSyncExternalStore } from "react";
import Link from "next/link";
import { ArrowUp } from "lucide-react";
import { NAV_ITEMS, SITE_CONFIG, SOCIAL_LINKS } from "@/data/site";
import { usePortfolioPreferences } from "@/hooks/usePortfolioPreferences";
import { getLocalized } from "@/lib/utils";

const emptySubscribe = () => () => {};
const getClientYear = () => new Date().getFullYear();
const getServerYear = () => 2026;

export function Footer() {
  const { locale, t } = usePortfolioPreferences();
  const currentYear = useSyncExternalStore(
    emptySubscribe,
    getClientYear,
    getServerYear
  );

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <footer className="theme-surface border-t border-[var(--border-subtle)] bg-[var(--bg-secondary)]">
      <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
        <div className="grid gap-10 md:grid-cols-12">
          <div className="md:col-span-5">
            <Link
              href="/#home"
              className="inline-flex items-center gap-2 font-display text-base font-extrabold tracking-[0.12em] text-[var(--text-primary)]"
            >
              <span
                aria-hidden="true"
                className="h-2 w-2 rounded-full bg-[var(--accent)]"
              />
              <span>{SITE_CONFIG.brandLogo}</span>
            </Link>
            <p className="mt-4 font-display text-lg font-semibold text-[var(--text-primary)]">
              {SITE_CONFIG.fullName}
            </p>
            <p className="mt-2 max-w-sm text-sm leading-relaxed text-[var(--text-secondary)]">
              {t.footer.tagline}
            </p>
          </div>

          <div className="md:col-span-4">
            <h3 className="text-xs font-semibold uppercase tracking-[0.15em] text-[var(--text-muted)]">
              {t.footer.navigationTitle}
            </h3>
            <ul className="mt-4 grid grid-cols-2 gap-2.5 text-sm">
              {NAV_ITEMS.map((item) => (
                <li key={item.id}>
                  <Link
                    href={item.href}
                    className="text-[var(--text-secondary)] transition-colors hover:text-[var(--accent)]"
                  >
                    {getLocalized(item.label, locale)}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div className="md:col-span-3">
            <h3 className="text-xs font-semibold uppercase tracking-[0.15em] text-[var(--text-muted)]">
              {t.footer.connectTitle}
            </h3>
            <ul className="mt-4 flex flex-col gap-2.5 text-sm">
              {SOCIAL_LINKS.map((social) => (
                <li key={social.id}>
                  <a
                    href={social.href}
                    target={social.id === "email" ? undefined : "_blank"}
                    rel={social.id === "email" ? undefined : "noopener noreferrer"}
                    className="text-[var(--text-secondary)] transition-colors hover:text-[var(--accent)]"
                  >
                    {social.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="mt-12 flex flex-col items-start justify-between gap-4 border-t border-[var(--border-subtle)] pt-8 sm:flex-row sm:items-center">
          <p className="text-xs text-[var(--text-secondary)]">
            &copy; {currentYear} {SITE_CONFIG.fullName}. {t.footer.rights}
          </p>

          <button
            type="button"
            onClick={scrollToTop}
            className="inline-flex items-center gap-2 rounded-full border border-[var(--border-subtle)] bg-[var(--bg-card)] px-4 py-2 text-xs font-semibold text-[var(--text-primary)] transition-all hover:-translate-y-0.5 hover:border-[var(--accent-border)] hover:text-[var(--accent)]"
          >
            <span>{t.footer.backToTop}</span>
            <ArrowUp className="h-3.5 w-3.5" />
          </button>
        </div>
      </div>
    </footer>
  );
}
