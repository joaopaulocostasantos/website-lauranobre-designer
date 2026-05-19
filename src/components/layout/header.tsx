"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Menu, X, Moon, Sun } from "lucide-react";
import { ButtonLink } from "@/components/ui/button-link";
import { Sheet, SheetContent, SheetTrigger, SheetTitle } from "@/components/ui/sheet";
import { useTheme } from "@/providers/theme-provider";
import type { Dictionary } from "@/i18n";
import type { Locale } from "@/lib/locale";
import { locales } from "@/lib/locale";
import { cn } from "@/lib/utils";
import { trackCtaClick } from "@/lib/ga4";

interface HeaderProps {
  dict: Dictionary;
  locale: Locale;
}

const NAV_ANCHORS = [
  { key: "services" as const, anchor: "#servicos" },
  { key: "portfolio" as const, anchor: "#portfolio" },
  { key: "about" as const, anchor: "#sobre" },
  { key: "faq" as const, anchor: "#faq" },
];

const LOCALE_LABELS: Record<Locale, string> = { pt: "PT", en: "EN", es: "ES" };

export function Header({ dict, locale }: HeaderProps) {
  const { theme, toggle } = useTheme();
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const pathname = usePathname();

  useEffect(() => {
    const handler = () => setScrolled(window.scrollY > 20);
    window.addEventListener("scroll", handler, { passive: true });
    return () => window.removeEventListener("scroll", handler);
  }, []);

  function buildLocaleHref(targetLocale: Locale) {
    const withoutLocale = pathname.replace(/^\/(pt|en|es)/, "") || "/";
    return `/${targetLocale}${withoutLocale}`;
  }

  return (
    <header
      className={cn(
        "fixed top-0 inset-x-0 z-50 transition-all duration-300",
        scrolled
          ? "bg-background/96 backdrop-blur-md border-b border-border/60 shadow-[0_1px_20px_-4px_rgb(0_0_0/0.08)]"
          : "bg-transparent"
      )}
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex h-[4.5rem] items-center justify-between">
          {/* Logo */}
          <Link
            href={`/${locale}`}
            className="text-lg font-extrabold text-primary tracking-tight hover:opacity-80 transition-opacity"
            aria-label="Laura Nobre — Página inicial"
          >
            Laura Nobre
          </Link>

          {/* Desktop Nav */}
          <nav className="hidden md:flex items-center gap-7" aria-label="Navegação principal">
            {NAV_ANCHORS.map(({ key, anchor }) => (
              <Link
                key={key}
                href={`/${locale}${anchor}`}
                className="text-sm font-medium text-muted-foreground hover:text-foreground transition-colors relative group"
              >
                {dict.nav[key]}
                <span className="absolute -bottom-0.5 left-0 h-px w-0 bg-primary group-hover:w-full transition-all duration-300" />
              </Link>
            ))}
          </nav>

          {/* Desktop Actions */}
          <div className="hidden md:flex items-center gap-3">
            {/* Locale switcher */}
            <div className="flex gap-0.5 bg-muted/60 rounded-lg p-0.5">
              {locales.map((loc) => (
                <Link
                  key={loc}
                  href={buildLocaleHref(loc)}
                  aria-label={`Mudar idioma para ${loc.toUpperCase()}`}
                  className={cn(
                    "text-xs font-bold px-2.5 py-1 rounded-md transition-all duration-200",
                    loc === locale
                      ? "bg-primary text-primary-foreground shadow-sm"
                      : "text-muted-foreground hover:text-foreground"
                  )}
                >
                  {LOCALE_LABELS[loc]}
                </Link>
              ))}
            </div>

            <button
              onClick={toggle}
              aria-label={theme === "dark" ? "Ativar modo claro" : "Ativar modo escuro"}
              className="p-2 rounded-lg text-muted-foreground hover:text-foreground hover:bg-muted transition-all"
            >
              {theme === "dark" ? <Sun size={18} /> : <Moon size={18} />}
            </button>

            <ButtonLink
              href={`/${locale}/contato`}
              size="sm"
              className="shadow-sm shadow-primary/20 font-semibold"
              onClick={() => trackCtaClick("header-cta", `/${locale}/contato`)}
            >
              {dict.nav.contact}
            </ButtonLink>
          </div>

          {/* Mobile menu */}
          <div className="md:hidden flex items-center gap-2">
            <button
              onClick={toggle}
              aria-label={theme === "dark" ? "Ativar modo claro" : "Ativar modo escuro"}
              className="p-2 rounded-lg text-muted-foreground hover:text-foreground transition-colors"
            >
              {theme === "dark" ? <Sun size={18} /> : <Moon size={18} />}
            </button>

            <Sheet open={open} onOpenChange={setOpen}>
              <SheetTrigger
                aria-label="Abrir menu"
                className="p-2 rounded-lg text-muted-foreground hover:text-foreground transition-colors"
              >
                {open ? <X size={20} /> : <Menu size={20} />}
              </SheetTrigger>
              <SheetContent side="right" className="w-72">
                <SheetTitle className="text-lg font-extrabold text-primary">
                  Laura Nobre
                </SheetTitle>
                <nav className="flex flex-col gap-1 mt-8" aria-label="Menu móvel">
                  {NAV_ANCHORS.map(({ key, anchor }) => (
                    <Link
                      key={key}
                      href={`/${locale}${anchor}`}
                      onClick={() => setOpen(false)}
                      className="text-base font-medium text-muted-foreground hover:text-foreground hover:bg-muted px-3 py-2.5 rounded-lg transition-colors"
                    >
                      {dict.nav[key]}
                    </Link>
                  ))}
                  <div className="pt-4 mt-2 border-t border-border">
                    <ButtonLink
                      href={`/${locale}/contato`}
                      className="w-full"
                      onClick={() => setOpen(false)}
                    >
                      {dict.nav.contact}
                    </ButtonLink>
                  </div>
                  <div className="flex gap-1 pt-3 bg-muted/60 rounded-lg p-1">
                    {locales.map((loc) => (
                      <Link
                        key={loc}
                        href={buildLocaleHref(loc)}
                        onClick={() => setOpen(false)}
                        className={cn(
                          "flex-1 text-center text-xs font-bold px-2 py-1.5 rounded-md transition-all",
                          loc === locale
                            ? "bg-primary text-primary-foreground shadow-sm"
                            : "text-muted-foreground hover:text-foreground"
                        )}
                      >
                        {LOCALE_LABELS[loc]}
                      </Link>
                    ))}
                  </div>
                </nav>
              </SheetContent>
            </Sheet>
          </div>
        </div>
      </div>
    </header>
  );
}
