import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowRight } from "lucide-react";
import { ButtonLink } from "@/components/ui/button-link";
import { Badge } from "@/components/ui/badge";
import { getDictionary } from "@/i18n";
import { locales, type Locale } from "@/lib/locale";
import { getProjectBySlug, getAllSlugs } from "@/data/portfolio";

interface Props {
  params: Promise<{ locale: string; slug: string }>;
}

export async function generateStaticParams() {
  return locales.flatMap((locale) =>
    getAllSlugs().map((slug) => ({ locale, slug }))
  );
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const project = getProjectBySlug(slug);
  if (!project) return {};
  return {
    title: project.title,
    description: project.description,
    openGraph: { images: [project.coverImage] },
  };
}

export default async function ProjectPage({ params }: Props) {
  const { locale, slug } = await params;
  const project = getProjectBySlug(slug);

  if (!project) notFound();

  const dict = getDictionary(locale as Locale);
  const { portfolio_page } = dict;

  return (
    <article className="pt-20">
      <div className="relative h-[50vh] min-h-64 bg-muted">
        <Image
          src={project.coverImage}
          alt={project.title}
          fill
          priority
          sizes="100vw"
          className="object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-background/80 to-transparent" />
        <div className="absolute bottom-8 left-0 right-0 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <Badge variant="secondary" className="mb-2">
            {portfolio_page.category}: {project.category}
          </Badge>
          <h1 className="text-3xl sm:text-4xl font-bold text-foreground">
            {project.title}
          </h1>
          <p className="text-muted-foreground mt-1 text-sm">
            {project.client} · {project.year}
          </p>
        </div>
      </div>

      <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8 py-16">
        <Link
          href={`/${locale}#portfolio`}
          className="inline-flex items-center gap-2 text-sm text-muted-foreground hover:text-foreground transition-colors mb-10"
        >
          <ArrowLeft size={14} />
          {portfolio_page.backToPortfolio}
        </Link>

        <p className="text-lg text-muted-foreground leading-relaxed mb-12">
          {project.description}
        </p>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-8 mb-16">
          <div className="bg-muted/40 rounded-xl p-6">
            <h2 className="font-bold text-base mb-3 text-foreground">
              {portfolio_page.challenge}
            </h2>
            <p className="text-sm text-muted-foreground leading-relaxed">
              {project.challenge}
            </p>
          </div>
          <div className="bg-primary/5 rounded-xl p-6">
            <h2 className="font-bold text-base mb-3 text-foreground">
              {portfolio_page.solution}
            </h2>
            <p className="text-sm text-muted-foreground leading-relaxed">
              {project.solution}
            </p>
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 mb-16">
          {project.galleryImages.map((src, idx) => (
            <div
              key={idx}
              className="relative aspect-square rounded-xl overflow-hidden bg-muted"
            >
              <Image
                src={src}
                alt={`${project.title} — imagem ${idx + 1}`}
                fill
                sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                className="object-cover hover:scale-105 transition-transform duration-500"
              />
            </div>
          ))}
        </div>

        <div className="text-center border-t border-border pt-12">
          <p className="text-xl font-bold text-foreground mb-4">
            {portfolio_page.cta}
          </p>
          <ButtonLink href={`/${locale}/contato`} size="lg" className="gap-2">
            {portfolio_page.ctaButton}
            <ArrowRight size={16} />
          </ButtonLink>
        </div>
      </div>
    </article>
  );
}
