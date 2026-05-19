import type { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
import { ArrowRight, ExternalLink } from "lucide-react";
import { SiInstagram, SiTiktok, SiBehance } from "react-icons/si";
import { FaLinkedin } from "react-icons/fa";
import { getDictionary } from "@/i18n";
import { locales, type Locale } from "@/lib/locale";

function getBrandIcon(href: string) {
  if (href.includes("instagram")) return SiInstagram;
  if (href.includes("tiktok")) return SiTiktok;
  if (href.includes("behance")) return SiBehance;
  if (href.includes("linkedin")) return FaLinkedin;
  return null;
}

interface Props {
  params: Promise<{ locale: string }>;
}

export async function generateStaticParams() {
  return locales.map((locale) => ({ locale }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { locale } = await params;
  const dict = getDictionary(locale as Locale);
  return {
    title: `${dict.bio.name} — Bio`,
    description: dict.bio.bio,
  };
}

export default async function BioPage({ params }: Props) {
  const { locale } = await params;
  const dict = getDictionary(locale as Locale);
  const { bio } = dict;

  return (
    <div className="min-h-screen flex items-center justify-center py-16 px-4">
      <div className="w-full max-w-sm flex flex-col items-center text-center gap-6">
        {/* Avatar */}
        <div className="relative w-24 h-24 rounded-full overflow-hidden bg-muted ring-4 ring-primary/20">
          <Image
            src="/about/laura-nobre.jpg"
            alt={`Foto de ${bio.name}`}
            fill
            sizes="96px"
            className="object-cover"
          />
        </div>

        <div>
          <h1 className="text-xl font-bold text-foreground">{bio.name}</h1>
          <p className="text-sm text-muted-foreground mt-1">{bio.role}</p>
          <p className="text-sm text-muted-foreground mt-3 leading-relaxed">
            {bio.bio}
          </p>
        </div>

        {/* Links */}
        <div className="w-full flex flex-col gap-3">
          {bio.links.map((link) => {
            const isExternal = link.href.startsWith("http");
            const isHighlighted = "highlight" in link && link.highlight;

            if (isExternal) {
              const BrandIcon = getBrandIcon(link.href);
              return (
                <a
                  key={link.label}
                  href={link.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={`flex items-center justify-center gap-2 w-full py-3 px-4 rounded-xl text-sm font-medium transition-colors ${
                    isHighlighted
                      ? "bg-primary text-primary-foreground hover:bg-primary/90"
                      : "border border-border text-foreground hover:bg-muted"
                  }`}
                >
                  {BrandIcon ? (
                    <BrandIcon size={15} aria-hidden />
                  ) : (
                    <ExternalLink size={14} aria-hidden />
                  )}
                  {link.label}
                </a>
              );
            }

            return (
              <Link
                key={link.label}
                href={`/${locale}${link.href}`}
                className={`flex items-center justify-center gap-2 w-full py-3 px-4 rounded-xl text-sm font-medium transition-colors ${
                  isHighlighted
                    ? "bg-primary text-primary-foreground hover:bg-primary/90"
                    : "border border-border text-foreground hover:bg-muted"
                }`}
              >
                {link.label}
                <ArrowRight size={14} aria-hidden />
              </Link>
            );
          })}
        </div>
      </div>
    </div>
  );
}
