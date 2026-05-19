"use client";

import Link from "next/link";
import { useConsent } from "@/providers/consent-provider";
import { Button } from "@/components/ui/button";
import type { Dictionary } from "@/i18n";
import type { Locale } from "@/lib/locale";

interface CookieBannerProps {
  dict: Dictionary;
  locale: Locale;
}

export function CookieBanner({ dict, locale }: CookieBannerProps) {
  const { status, acceptAll, acceptEssential } = useConsent();

  if (status !== "unknown") return null;

  const { cookies } = dict;

  return (
    <div
      role="dialog"
      aria-label="Aviso de cookies"
      className="fixed bottom-0 inset-x-0 z-50 p-4 bg-card border-t border-border shadow-lg"
    >
      <div className="mx-auto max-w-4xl flex flex-col sm:flex-row gap-4 items-center justify-between">
        <p className="text-sm text-muted-foreground text-center sm:text-left">
          {cookies.message}{" "}
          <Link
            href={`/${locale}/privacidade`}
            className="underline hover:text-foreground transition-colors"
          >
            {cookies.privacyLink}
          </Link>
          .
        </p>
        <div className="flex gap-3 shrink-0">
          <Button variant="outline" size="sm" onClick={acceptEssential}>
            {cookies.essentialOnly}
          </Button>
          <Button size="sm" onClick={acceptAll}>
            {cookies.acceptAll}
          </Button>
        </div>
      </div>
    </div>
  );
}
