import Link from "next/link";
import { SiInstagram, SiTiktok, SiBehance } from "react-icons/si";
import { FaLinkedin } from "react-icons/fa";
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
    Icon: SiInstagram,
  },
  {
    label: "TikTok",
    href: "https://www.tiktok.com/@lauranobredsgn",
    Icon: SiTiktok,
  },
  {
    label: "Behance",
    href: "https://www.behance.net/laura-nobre",
    Icon: SiBehance,
  },
  {
    label: "LinkedIn",
    href: "https://www.linkedin.com/in/laura-nobre-/",
    Icon: FaLinkedin,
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
    <footer
      className="mt-auto relative overflow-hidden"
      style={{
        background:
          "linear-gradient(160deg, oklch(0.24 0.04 232) 0%, oklch(0.2 0.035 232) 100%)",
      }}
    >
      {/* Subtle top gradient line */}
      <div className="h-px w-full bg-gradient-to-r from-transparent via-white/20 to-transparent" />

      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-14">
        <div className="grid grid-cols-1 gap-10 sm:grid-cols-2 lg:grid-cols-4">
          {/* Brand */}
          <div className="lg:col-span-2">
            <p className="text-xl font-extrabold text-white mb-2 tracking-tight">
              Laura Nobre
            </p>
            <p className="text-white/60 text-sm max-w-xs leading-relaxed">
              {dict.footer.tagline}
            </p>
            <div className="flex gap-3 mt-6">
              {SOCIAL_LINKS.map(({ label, href, Icon }) => (
                <a
                  key={label}
                  href={href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={label}
                  className="w-9 h-9 rounded-lg bg-white/10 flex items-center justify-center text-white/60 hover:text-white hover:bg-white/20 transition-all duration-200"
                >
                  <Icon size={16} />
                </a>
              ))}
            </div>
          </div>

          {/* Nav */}
          <div>
            <p className="text-xs font-bold mb-5 uppercase tracking-widest text-white/40">
              {dict.footer.nav}
            </p>
            <nav className="flex flex-col gap-2.5">
              {NAV_LINKS.map(({ key, anchor }) => (
                <Link
                  key={key}
                  href={`/${locale}${anchor}`}
                  className="text-sm text-white/60 hover:text-white transition-colors"
                >
                  {dict.nav[key]}
                </Link>
              ))}
              <Link
                href={`/${locale}/contato`}
                className="text-sm text-white/60 hover:text-white transition-colors"
              >
                {dict.nav.contact}
              </Link>
            </nav>
          </div>

          {/* Legal */}
          <div>
            <p className="text-xs font-bold mb-5 uppercase tracking-widest text-white/40">
              {dict.footer.legal}
            </p>
            <nav className="flex flex-col gap-2.5">
              <Link
                href={`/${locale}/privacidade`}
                className="text-sm text-white/60 hover:text-white transition-colors"
              >
                {dict.footer.privacidade}
              </Link>
              <Link
                href={`/${locale}/termos`}
                className="text-sm text-white/60 hover:text-white transition-colors"
              >
                {dict.footer.termos}
              </Link>
            </nav>
            <p className="text-xs text-white/30 mt-5">
              {dict.footer.cnpj}
            </p>
          </div>
        </div>

        <div className="mt-12 pt-6 border-t border-white/10 flex flex-col sm:flex-row justify-between items-center gap-4 text-xs text-white/30">
          <p>
            &copy; {year} Laura Nobre. {dict.footer.allRights}
          </p>
          <p>{dict.footer.credit}</p>
        </div>
      </div>
    </footer>
  );
}
