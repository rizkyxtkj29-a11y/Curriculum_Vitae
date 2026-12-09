"use client";

import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import { usePortfolioPreferences } from "@/hooks/usePortfolioPreferences";

export default function NotFound() {
  const { t } = usePortfolioPreferences();

  return (
    <section className="flex min-h-[70vh] items-center justify-center bg-[var(--bg-primary)] px-4 py-24">
      <div className="max-w-lg rounded-3xl border border-[var(--border-subtle)] bg-[var(--bg-card)] p-10 text-center shadow-[var(--shadow-card)]">
        <p className="font-display text-6xl font-extrabold text-[var(--accent)]">
          {t.notFound.code}
        </p>
        <h1 className="mt-4 font-display text-2xl font-bold text-[var(--text-primary)] sm:text-3xl">
          {t.notFound.title}
        </h1>
        <p className="mt-3 text-sm leading-relaxed text-[var(--text-secondary)]">
          {t.notFound.description}
        </p>
        <Link
          href="/"
          className="mt-7 inline-flex items-center gap-2 rounded-full bg-[var(--accent)] px-6 py-3 text-sm font-bold text-[var(--accent-fg)] transition-colors hover:bg-[var(--accent-hover)]"
        >
          <ArrowLeft className="h-4 w-4" />
          <span>{t.notFound.backHome}</span>
        </Link>
      </div>
    </section>
  );
}
