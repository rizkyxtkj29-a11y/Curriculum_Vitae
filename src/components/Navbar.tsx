"use client";

import React, { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { AnimatePresence, motion } from "framer-motion";
import { Menu, Moon, Sun, X } from "lucide-react";
import { NAV_ITEMS, SITE_CONFIG } from "@/data/site";
import { usePortfolioPreferences } from "@/hooks/usePortfolioPreferences";
import { cn, getLocalized } from "@/lib/utils";

export function Navbar() {
  const pathname = usePathname();
  const { theme, locale, t, mounted, toggleTheme, setLocale } =
    usePortfolioPreferences();
  const [mobileOpen, setMobileOpen] = useState(false);
  const [activeSection, setActiveSection] = useState<string>("home");
  const [scrolled, setScrolled] = useState(false);
  const clickLockUntilRef = useRef<number>(0);

  useEffect(() => {
    let rafId = 0;

    const updateScrollState = () => {
      rafId = 0;
      const scrollY = window.scrollY;
      setScrolled(scrollY > 16);

      if (pathname !== "/") return;
      if (Date.now() < clickLockUntilRef.current) return;

      const docEl = document.documentElement;
      const nearBottom =
        window.innerHeight + scrollY >= docEl.scrollHeight - 24;

      if (nearBottom) {
        const lastItem = NAV_ITEMS[NAV_ITEMS.length - 1];
        if (lastItem) setActiveSection(lastItem.id);
        return;
      }

      const probeY = scrollY + Math.min(window.innerHeight * 0.32, 260);
      let currentId = NAV_ITEMS[0]?.id ?? "home";

      for (const item of NAV_ITEMS) {
        const el = document.getElementById(item.id);
        if (!el) continue;
        const top = el.getBoundingClientRect().top + scrollY;
        if (top <= probeY) {
          currentId = item.id;
        }
      }

      setActiveSection(currentId);
    };

    const onScrollOrResize = () => {
      if (!rafId) {
        rafId = window.requestAnimationFrame(updateScrollState);
      }
    };

    updateScrollState();
    window.addEventListener("scroll", onScrollOrResize, { passive: true });
    window.addEventListener("resize", onScrollOrResize, { passive: true });

    return () => {
      if (rafId) window.cancelAnimationFrame(rafId);
      window.removeEventListener("scroll", onScrollOrResize);
      window.removeEventListener("resize", onScrollOrResize);
    };
  }, [pathname]);

  const handleNavClick = (sectionId: string) => {
    if (pathname === "/") {
      setActiveSection(sectionId);
      clickLockUntilRef.current = Date.now() + 750;
    }
    setMobileOpen(false);
  };

  useEffect(() => {
    if (!mobileOpen) return;
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") setMobileOpen(false);
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [mobileOpen]);

  return (
    <header
      className={cn(
        "sticky top-0 z-50 w-full transition-all duration-300",
        scrolled
          ? "border-b border-[var(--border-subtle)] bg-[var(--glass-bg)] backdrop-blur-xl"
          : "border-b border-transparent bg-transparent"
      )}
    >
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[60] focus:rounded-lg focus:bg-[var(--accent)] focus:px-4 focus:py-2 focus:text-sm focus:font-semibold focus:text-[var(--accent-fg)]"
      >
        {t.skipToContent}
      </a>

      <div className="mx-auto flex h-18 max-w-7xl items-center justify-between gap-4 px-4 sm:px-6 lg:px-8">
        {/* Brand Logo */}
        <Link
          href="/#home"
          onClick={() => handleNavClick("home")}
          className="group inline-flex items-center gap-2 font-display text-sm font-extrabold tracking-[0.12em] text-[var(--text-primary)] sm:text-base"
        >
          <span
            aria-hidden="true"
            className="h-2 w-2 rounded-full bg-[var(--accent)] transition-transform duration-300 group-hover:scale-125"
          />
          <span>{SITE_CONFIG.brandLogo}</span>
        </Link>

        {/* Desktop Nav */}
        <nav aria-label={t.nav.primaryAria} className="hidden items-center gap-1 lg:flex">
          {NAV_ITEMS.map((item) => {
            const isActive =
              pathname === "/"
                ? activeSection === item.id
                : item.id === "projects" && pathname.startsWith("/projects");

            return (
              <Link
                key={item.id}
                href={item.href}
                onClick={() => handleNavClick(item.id)}
                className={cn(
                  "relative rounded-full px-3.5 py-2 text-sm font-medium transition-colors",
                  isActive
                    ? "text-[var(--text-primary)]"
                    : "text-[var(--text-secondary)] hover:text-[var(--text-primary)]"
                )}
              >
                {isActive ? (
                  <motion.span
                    layoutId="nav-active-pill"
                    transition={{ type: "spring", stiffness: 380, damping: 32 }}
                    className="absolute inset-0 -z-10 rounded-full border border-[var(--border-subtle)] bg-[var(--bg-card)]"
                  />
                ) : null}
                {getLocalized(item.label, locale)}
              </Link>
            );
          })}
        </nav>

        {/* Controls */}
        <div className="flex items-center gap-2.5">
          {/* Language Switcher */}
          <div
            role="group"
            aria-label={t.nav.languageAria}
            className="inline-flex items-center rounded-full border border-[var(--border-subtle)] bg-[var(--bg-secondary)] p-0.5 text-xs font-semibold"
          >
            <button
              type="button"
              onClick={() => setLocale("id")}
              aria-pressed={locale === "id"}
              className={cn(
                "rounded-full px-2.5 py-1 transition-all",
                locale === "id"
                  ? "bg-[var(--accent)] text-[var(--accent-fg)]"
                  : "text-[var(--text-secondary)] hover:text-[var(--text-primary)]"
              )}
            >
              ID
            </button>
            <button
              type="button"
              onClick={() => setLocale("en")}
              aria-pressed={locale === "en"}
              className={cn(
                "rounded-full px-2.5 py-1 transition-all",
                locale === "en"
                  ? "bg-[var(--accent)] text-[var(--accent-fg)]"
                  : "text-[var(--text-secondary)] hover:text-[var(--text-primary)]"
              )}
            >
              EN
            </button>
          </div>

          {/* Theme Switcher */}
          <button
            type="button"
            onClick={toggleTheme}
            aria-label={
              theme === "dark" ? t.nav.themeToLight : t.nav.themeToDark
            }
            className="relative inline-flex h-9 w-9 items-center justify-center rounded-full border border-[var(--border-subtle)] bg-[var(--bg-secondary)] text-[var(--text-primary)] transition-colors hover:border-[var(--accent-border)] hover:text-[var(--accent)]"
          >
            <AnimatePresence mode="wait" initial={false}>
              {mounted && theme === "light" ? (
                <motion.span
                  key="moon"
                  initial={{ opacity: 0, rotate: -45, scale: 0.7 }}
                  animate={{ opacity: 1, rotate: 0, scale: 1 }}
                  exit={{ opacity: 0, rotate: 45, scale: 0.7 }}
                  transition={{ duration: 0.2 }}
                >
                  <Moon className="h-4 w-4" />
                </motion.span>
              ) : (
                <motion.span
                  key="sun"
                  initial={{ opacity: 0, rotate: 45, scale: 0.7 }}
                  animate={{ opacity: 1, rotate: 0, scale: 1 }}
                  exit={{ opacity: 0, rotate: -45, scale: 0.7 }}
                  transition={{ duration: 0.2 }}
                >
                  <Sun className="h-4 w-4" />
                </motion.span>
              )}
            </AnimatePresence>
          </button>

          {/* Mobile Menu Trigger */}
          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-expanded={mobileOpen}
            aria-controls="mobile-navigation-drawer"
            aria-label={mobileOpen ? t.nav.closeMenu : t.nav.openMenu}
            className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-[var(--border-subtle)] bg-[var(--bg-secondary)] text-[var(--text-primary)] transition-colors hover:border-[var(--accent-border)] lg:hidden"
          >
            {mobileOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer */}
      <AnimatePresence>
        {mobileOpen ? (
          <motion.div
            id="mobile-navigation-drawer"
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
            className="overflow-hidden border-b border-[var(--border-subtle)] bg-[var(--bg-secondary)] lg:hidden"
          >
            <nav
              aria-label={t.nav.mobileAria}
              className="mx-auto flex max-w-7xl flex-col gap-1 px-4 py-4 sm:px-6"
            >
              {NAV_ITEMS.map((item, idx) => (
                <motion.div
                  key={item.id}
                  initial={{ opacity: 0, x: -12 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: idx * 0.03 }}
                >
                  <Link
                    href={item.href}
                    onClick={() => handleNavClick(item.id)}
                    className="flex items-center justify-between rounded-xl px-4 py-3 text-base font-medium text-[var(--text-primary)] transition-colors hover:bg-[var(--bg-card)] hover:text-[var(--accent)]"
                  >
                    <span>{getLocalized(item.label, locale)}</span>
                    <span className="text-xs text-[var(--text-muted)]">
                      0{idx + 1}
                    </span>
                  </Link>
                </motion.div>
              ))}
            </nav>
          </motion.div>
        ) : null}
      </AnimatePresence>
    </header>
  );
}
