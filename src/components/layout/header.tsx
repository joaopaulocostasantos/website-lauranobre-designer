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
          ? "bg-background/95 backdrop-blur border-b border-border shadow-sm"
          : "bg-transparent"
      )}
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex h-16 items-center justify-between">
          {/* Logo */}
          <Link
            href={`/${locale}`}
            className="text-lg font-bold text-primary tracking-tight"
            aria-label="Laura Nobre — Página inicial"
          >
            Laura Nobre
          </Link>

          {/* Desktop Nav */}
          <nav className="hidden md:flex items-center gap-6" aria-label="Navegação principal">
            {NAV_ANCHORS.map(({ key, anchor }) => (
              <Link
                key={key}
                href={`/${locale}${anchor}`}
                className="text-sm font-medium text-muted-foreground hover:text-foreground transition-colors"
              >
                {dict.nav[key]}
              </Link>
            ))}
          </nav>

          {/* Desktop Actions */}
          <div className="hidden md:flex items-center gap-3">
            <div className="flex gap-1">
              {locales.map((loc) => (
                <Link
                  key={loc}
                  href={buildLocaleHref(loc)}
                  aria-label={`Mudar idioma para ${loc.toUpperCase()}`}
                  className={cn(
                    "text-xs font-semibold px-2 py-1 rounded transition-colors",
                    loc === locale
                      ? "bg-primary text-primary-foreground"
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
              className="p-2 rounded-md text-muted-foreground hover:text-foreground hover:bg-muted transition-colors"
            >
              {theme === "dark" ? <Sun size={18} /> : <Moon size={18} />}
            </button>

            <ButtonLink
              href={`/${locale}/contato`}
              size="sm"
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
              className="p-2 rounded-md text-muted-foreground hover:text-foreground transition-colors"
            >
              {theme === "dark" ? <Sun size={18} /> : <Moon size={18} />}
            </button>

            <Sheet open={open} onOpenChange={setOpen}>
              <SheetTrigger aria-label="Abrir menu" className="p-2 rounded-md text-muted-foreground hover:text-foreground transition-colors">
                {open ? <X size={20} /> : <Menu size={20} />}
              </SheetTrigger>
              <SheetContent side="right" className="w-72">
                <SheetTitle className="text-base font-bold text-primary">
                  Laura Nobre
                </SheetTitle>
                <nav className="flex flex-col gap-4 mt-8" aria-label="Menu móvel">
                  {NAV_ANCHORS.map(({ key, anchor }) => (
                    <Link
                      key={key}
                      href={`/${locale}${anchor}`}
                      onClick={() => setOpen(false)}
                      className="text-base font-medium text-muted-foreground hover:text-foreground transition-colors"
                    >
                      {dict.nav[key]}
                    </Link>
                  ))}
                  <div className="pt-4 border-t border-border">
                    <ButtonLink
                      href={`/${locale}/contato`}
                      className="w-full"
                      onClick={() => setOpen(false)}
                    >
                      {dict.nav.contact}
                    </ButtonLink>
                  </div>
                  <div className="flex gap-2 pt-2">
                    {locales.map((loc) => (
                      <Link
                        key={loc}
                        href={buildLocaleHref(loc)}
                        onClick={() => setOpen(false)}
                        className={cn(
                          "text-xs font-semibold px-2 py-1 rounded transition-colors",
                          loc === locale
                            ? "bg-primary text-primary-foreground"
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
