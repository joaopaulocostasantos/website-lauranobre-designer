import Link from "next/link";
import { AtSign, Share, Globe, Link2 } from "lucide-react";
import type { Dictionary } from "@/i18n";
import type { Locale } from "@/lib/locale";

interface FooterProps {
  dict: Dictionary;
  locale: Locale;
}

const SOCIAL_LINKS = [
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
    label: "Behance",
    href: "https://www.behance.net/laura-nobre",
    Icon: Globe,
  },
  {
    label: "LinkedIn",
    href: "https://www.linkedin.com/in/laura-nobre-/",
    Icon: Link2,
  },
];

const NAV_LINKS = [
  { key: "services" as const, anchor: "#servicos" },
  { key: "portfolio" as const, anchor: "#portfolio" },
  { key: "about" as const, anchor: "#sobre" },
  { key: "faq" as const, anchor: "#faq" },
];

export function Footer({ dict, locale }: FooterProps) {
  const year = new Date().getFullYear();

  return (
    <footer className="bg-primary text-primary-foreground mt-auto">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 gap-10 sm:grid-cols-2 lg:grid-cols-4">
          {/* Brand */}
          <div className="lg:col-span-2">
            <p className="text-xl font-bold mb-2">Laura Nobre</p>
            <p className="text-primary-foreground/70 text-sm max-w-xs">
              {dict.footer.tagline}
            </p>
            <div className="flex gap-4 mt-6">
              {SOCIAL_LINKS.map(({ label, href, Icon }) => (
                <a
                  key={label}
                  href={href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={label}
                  className="text-primary-foreground/70 hover:text-primary-foreground transition-colors"
                >
                  <Icon size={20} />
                </a>
              ))}
            </div>
          </div>

          {/* Nav */}
          <div>
            <p className="text-sm font-semibold mb-4 uppercase tracking-wider">
              {dict.footer.nav}
            </p>
            <nav className="flex flex-col gap-2">
              {NAV_LINKS.map(({ key, anchor }) => (
                <Link
                  key={key}
                  href={`/${locale}${anchor}`}
                  className="text-sm text-primary-foreground/70 hover:text-primary-foreground transition-colors"
                >
                  {dict.nav[key]}
                </Link>
              ))}
              <Link
                href={`/${locale}/contato`}
                className="text-sm text-primary-foreground/70 hover:text-primary-foreground transition-colors"
              >
                {dict.nav.contact}
              </Link>
            </nav>
          </div>

          {/* Legal */}
          <div>
            <p className="text-sm font-semibold mb-4 uppercase tracking-wider">
              {dict.footer.legal}
            </p>
            <nav className="flex flex-col gap-2">
              <Link
                href={`/${locale}/privacidade`}
                className="text-sm text-primary-foreground/70 hover:text-primary-foreground transition-colors"
              >
                {dict.footer.privacidade}
              </Link>
              <Link
                href={`/${locale}/termos`}
                className="text-sm text-primary-foreground/70 hover:text-primary-foreground transition-colors"
              >
                {dict.footer.termos}
              </Link>
            </nav>
            <p className="text-xs text-primary-foreground/50 mt-4">
              {dict.footer.cnpj}
            </p>
          </div>
        </div>

        <div className="mt-12 pt-6 border-t border-primary-foreground/20 flex flex-col sm:flex-row justify-between items-center gap-4 text-xs text-primary-foreground/50">
          <p>
            &copy; {year} Laura Nobre. {dict.footer.allRights}
          </p>
          <p>{dict.footer.credit}</p>
        </div>
      </div>
    </footer>
  );
}
