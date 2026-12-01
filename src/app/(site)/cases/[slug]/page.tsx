import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowRight, BookOpen, Briefcase, CalendarDays, Sparkles } from "lucide-react";

import { CaseBlocks } from "@/components/cases/case-blocks";
import { ForedragImage } from "@/components/foredrag/foredrag-image";
import { Container } from "@/components/layout/container";
import { PrimaryButton } from "@/components/ui/button";
import { cases, getCaseBySlug, getCaseHref, type Case } from "@/lib/constants/cases";
import { getForedragBySlug, getForedragHref } from "@/lib/constants/foredrag";
import { siteConfig } from "@/lib/constants/site";
import { cn } from "@/lib/utils/cn";

type CasePageProps = {
  params: Promise<{ slug: string }>;
};

export function generateStaticParams() {
  return cases.map((item) => ({ slug: item.slug }));
}

export async function generateMetadata({ params }: CasePageProps): Promise<Metadata> {
  const { slug } = await params;
  const item = getCaseBySlug(slug);

  if (!item) {
    return { title: "Cases" };
  }

  const path = getCaseHref(item.slug);
  const title = `${item.title} — case`;

  return {
    title,
    description: item.summary,
    alternates: { canonical: path },
    openGraph: {
      type: "article",
      locale: "da_DK",
      url: `${siteConfig.url}${path}`,
      siteName: siteConfig.name,
      title,
      description: item.summary,
      images: [
        {
          url: item.photo.src,
          width: item.photo.width,
          height: item.photo.height,
          alt: item.photo.alt,
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title,
      description: item.summary,
      images: [`${siteConfig.url}${item.photo.src}`],
    },
  };
}

function CaseHeroText({ item }: { item: Case }) {
  return (
    <>
      <Link
        href="/cases"
        className="inline-flex min-h-11 items-center gap-2 text-sm font-semibold text-cream/85 hover:text-cream"
      >
        <ArrowLeft className="size-4" aria-hidden="true" />
        Alle cases
      </Link>
      <p className="mt-4 text-xs font-semibold uppercase tracking-[0.22em] text-coral-light">
        Case · {item.client}
      </p>
      {/* Smaller minimum than other heroes: case titles can hold long Danish words. */}
      <h1 className="mt-3 max-w-5xl font-display text-[clamp(2.6rem,8vw,7.5rem)] leading-[0.88]">
        {item.title}
      </h1>
      <p className="mt-5 max-w-2xl text-lg leading-[1.55] text-cream/90 lg:text-xl">
        {item.tagline}
      </p>
    </>
  );
}

export default async function CasePage({ params }: CasePageProps) {
  const { slug } = await params;
  const item = getCaseBySlug(slug);

  if (!item) {
    notFound();
  }

  const talk = item.relatedForedrag ? getForedragBySlug(item.relatedForedrag) : undefined;
  const otherCases = cases.filter((other) => other.slug !== item.slug);

  const facts = [
    { icon: Briefcase, label: "Kunde", value: item.client },
    { icon: CalendarDays, label: "År", value: item.year },
    { icon: Sparkles, label: "Ydelser", value: item.services.join(", ") },
    { icon: BookOpen, label: "Læsetid", value: item.readingTime },
  ];

  return (
    <article>
      {item.heroLayout === "split" ? (
        /* Split hero: for portrait or close-up photos, like the talk pages */
        <header className="grid bg-navy text-cream lg:min-h-[72vh] lg:grid-cols-[0.9fr_1.1fr]">
          <ForedragImage
            photo={item.photo}
            className="aspect-[4/5] max-h-[78vh] w-full sm:aspect-[4/3] lg:order-2 lg:aspect-auto lg:max-h-none"
            sizes="(min-width: 1024px) 55vw, 100vw"
            priority
          />
          <div className="flex flex-col justify-end px-6 py-10 sm:px-10 lg:py-16 lg:pl-[max(2rem,calc((100vw_-_1280px)/2_+_2rem))] lg:pr-12">
            <CaseHeroText item={item} />
          </div>
        </header>
      ) : (
        /* Full-bleed photo hero */
        <header className="relative isolate flex min-h-[560px] items-end overflow-hidden lg:min-h-[72vh]">
          <ForedragImage photo={item.photo} className="absolute inset-0 -z-20" sizes="100vw" priority />
          <div
            aria-hidden="true"
            className="absolute inset-0 -z-10 bg-gradient-to-t from-navy-dark/95 via-navy-dark/60 to-navy-dark/15"
          />
          <Container className="pb-12 pt-32 text-cream lg:pb-20">
            <CaseHeroText item={item} />
          </Container>
        </header>
      )}

      {/* Key facts */}
      <div className="border-b border-navy/10 bg-cream-dark">
        <Container className="py-3 lg:py-8">
          <dl className="grid grid-cols-2 gap-x-8 lg:grid-cols-4 lg:gap-x-0">
            {facts.map(({ icon: Icon, label, value }) => (
              <div
                key={label}
                className="flex gap-3 border-t border-navy/15 py-5 [&:nth-child(-n+2)]:border-t-0 lg:border-l lg:border-t-0 lg:px-6 lg:py-1 lg:first:border-l-0 lg:first:pl-0"
              >
                <Icon className="mt-0.5 size-5 shrink-0 text-coral" strokeWidth={1.75} aria-hidden="true" />
                <div>
                  <dt className="text-xs font-semibold uppercase tracking-[0.14em] text-navy/60">{label}</dt>
                  <dd className="mt-1.5 text-base leading-snug text-navy">{value}</dd>
                </div>
              </div>
            ))}
          </dl>
        </Container>
      </div>

      {/* The long read */}
      <div className="bg-cream pb-20 pt-14 lg:pb-28 lg:pt-20">
        <CaseBlocks blocks={item.blocks} />

        {/* Credits */}
        <Container className="mt-20 lg:mt-28">
          <div className="lg:pl-[25%]">
            <h2 className="border-b-2 border-navy pb-3 font-display text-[32px] leading-none text-navy">
              Bag casen
            </h2>
            <dl>
              {item.credits.map((credit) => (
                <div
                  key={credit.label}
                  className="grid gap-1 border-b border-navy/15 py-3 sm:grid-cols-[200px_1fr] sm:gap-6"
                >
                  <dt className="text-sm font-semibold text-navy/60">{credit.label}</dt>
                  <dd className="text-base text-navy">{credit.value}</dd>
                </div>
              ))}
            </dl>
          </div>
        </Container>
      </div>

      {/* CTA — with a photo beside it when the case has one, like the talk pages */}
      <section className={cn("bg-navy text-cream", item.ctaPhoto && "grid lg:grid-cols-2")}>
        {item.ctaPhoto ? (
          <ForedragImage
            photo={item.ctaPhoto}
            decorative
            className="aspect-[16/10] lg:aspect-auto lg:min-h-[520px]"
            sizes="(min-width: 1024px) 50vw, 100vw"
          />
        ) : null}
        <div
          className={cn(
            "grid gap-10 py-16 lg:py-24",
            item.ctaPhoto
              ? "content-center px-6 sm:px-10 lg:px-16"
              : "mx-auto w-full max-w-[1280px] px-6 lg:grid-cols-[1.2fr_0.8fr] lg:items-end lg:px-8",
          )}
        >
          <div>
            <h2 className="font-display text-[clamp(2.75rem,5vw,4.5rem)] leading-[0.92]">
              Skal vi skabe noget lignende for jer?
            </h2>
            <p className="mt-4 max-w-xl text-lg leading-relaxed text-cream/80">
              Vi elsker projekter, hvor teknologi, kreativitet og mennesker mødes.
              Fortæl os, hvad I går og tænker på.
            </p>
            <PrimaryButton href="/kontakt" surface="dark" className="mt-8 h-12 px-6 text-[15px]">
              Kontakt os
            </PrimaryButton>
          </div>
          {talk ? (
            <Link
              href={getForedragHref(talk.slug)}
              className="group flex max-w-md flex-col gap-2 border-t border-cream/25 pt-5"
            >
              <span className="text-xs font-semibold uppercase tracking-[0.14em] text-coral-light">
                Hør casen som foredrag
              </span>
              <span className="font-display text-[36px] leading-none">{talk.title}</span>
              <span className="text-base text-cream/75">{talk.tagline}</span>
              <span className="mt-2 inline-flex items-center gap-2 text-sm font-semibold">
                Se foredraget
                <ArrowRight
                  className="size-4 text-coral-light transition-transform group-hover:translate-x-1"
                  aria-hidden="true"
                />
              </span>
            </Link>
          ) : null}
        </div>
      </section>

      {/* Other cases */}
      {otherCases.length > 0 ? (
        <section className="bg-cream py-16 lg:py-24">
          <Container>
            <h2 className="border-b-2 border-navy pb-4 font-display text-4xl text-navy lg:text-5xl">
              Flere cases
            </h2>
            <ul className="mt-8 grid gap-10 md:grid-cols-2">
              {otherCases.map((other) => (
                <li key={other.slug}>
                  <Link href={getCaseHref(other.slug)} className="group flex flex-col gap-3">
                    <ForedragImage
                      photo={other.photo}
                      decorative
                      className="aspect-[16/10]"
                      sizes="(min-width: 768px) 600px, 100vw"
                    />
                    <span className="text-xs font-semibold uppercase tracking-[0.14em] text-coral-dark">
                      {other.client}
                    </span>
                    <span className="font-display text-[36px] leading-none text-navy group-hover:text-coral-dark">
                      {other.title}
                    </span>
                  </Link>
                </li>
              ))}
            </ul>
          </Container>
        </section>
      ) : null}
    </article>
  );
}
