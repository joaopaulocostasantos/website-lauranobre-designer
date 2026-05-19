"use client";

import { useEffect } from "react";
import { CheckCircle, ArrowLeft, AtSign, Share, Link2 } from "lucide-react";
import { ButtonLink } from "@/components/ui/button-link";
import { ButtonAnchor } from "@/components/ui/button-link";
import { getDictionary } from "@/i18n";
import { type Locale } from "@/lib/locale";
import { pixelLead } from "@/lib/meta-pixel";
import { trackGenerateLead } from "@/lib/ga4";
import { use } from "react";

interface Props {
  params: Promise<{ locale: string }>;
}

const SOCIAL = [
  {
    label: "Instagram",
    href: "https://www.instagram.com/lauranobredsgn/",
    Icon: AtSign,
  },
  {
    label: "TikTok",
    href: "https://www.tiktok.com/@lauranobredsgn",
    Icon: Share,
  },
  {
    label: "LinkedIn",
    href: "https://www.linkedin.com/in/laura-nobre-/",
    Icon: Link2,
  },
];

export default function ObrigadoPage({ params }: Props) {
  const { locale } = use(params);
  const dict = getDictionary(locale as Locale);
  const { thanks } = dict;

  useEffect(() => {
    const alreadyFired = sessionStorage.getItem("ln_thanks_fired");
    if (!alreadyFired) {
      trackGenerateLead({ from: "thanks-page" });
      pixelLead("thanks-page");
      sessionStorage.setItem("ln_thanks_fired", "1");
    }
  }, []);

  return (
    <div className="pt-24 pb-20 min-h-screen flex items-center">
      <div className="mx-auto max-w-xl px-4 sm:px-6 text-center">
        <CheckCircle size={56} className="text-primary mx-auto mb-6" aria-hidden />
        <h1 className="text-3xl sm:text-4xl font-bold text-foreground mb-4">
          {thanks.title}
        </h1>
        <p className="text-muted-foreground text-lg mb-10">{thanks.sub}</p>

        <ol className="text-left space-y-3 mb-12">
          {thanks.steps.map((step, i) => (
            <li key={i} className="flex items-start gap-3 text-sm text-muted-foreground">
              <span className="w-6 h-6 rounded-full bg-primary/10 text-primary flex items-center justify-center text-xs font-bold shrink-0">
                {i + 1}
              </span>
              {step}
            </li>
          ))}
        </ol>

        <p className="text-sm font-semibold text-foreground mb-4">
          {thanks.followTitle}
        </p>
        <div className="flex justify-center gap-6 mb-10">
          {SOCIAL.map(({ label, href, Icon }) => (
            <ButtonAnchor
              key={label}
              href={href}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={label}
              variant="ghost"
              size="icon"
            >
              <Icon size={24} />
            </ButtonAnchor>
          ))}
        </div>

        <ButtonLink href={`/${locale}`} variant="outline" className="gap-2">
          <ArrowLeft size={14} />
          {thanks.backHome}
        </ButtonLink>
      </div>
    </div>
  );
}
