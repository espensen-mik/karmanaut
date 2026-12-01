import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowRight } from "lucide-react";

import { BookButton } from "@/components/foredrag/book-button";
import { ForedragFacts } from "@/components/foredrag/foredrag-facts";
import { ForedragImage } from "@/components/foredrag/foredrag-image";
import { ShareButtons } from "@/components/foredrag/share-buttons";
import { Container } from "@/components/layout/container";
import { SecondaryButton } from "@/components/ui/button";
import {
  foredrag,
  getForedragBySlug,
  getForedragHref,
  type Foredrag,
} from "@/lib/constants/foredrag";
import { siteConfig } from "@/lib/constants/site";

type ForedragPageProps = {
  params: Promise<{ slug: string }>;
};

export function generateStaticParams() {
  return foredrag.map((talk) => ({ slug: talk.slug }));
}

export async function generateMetadata({
  params,
}: ForedragPageProps): Promise<Metadata> {
  const { slug } = await params;
  const talk = getForedragBySlug(slug);

  if (!talk) {
    return { title: "Foredrag" };
  }

  const path = getForedragHref(talk.slug);
  const title = `${talk.title} — foredrag`;

  // A full Open Graph block so the link looks good when shared by mail or chat.
  return {
    title,
    description: talk.summary,
    alternates: { canonical: path },
    openGraph: {
      type: "website",
      locale: "da_DK",
      url: `${siteConfig.url}${path}`,
      siteName: siteConfig.name,
      title,
      description: talk.summary,
      images: [
        {
          url: talk.photo.src,
          width: talk.photo.width,
          height: talk.photo.height,
          alt: talk.photo.alt,
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title,
      description: talk.summary,
      images: [`${siteConfig.url}${talk.photo.src}`],
    },
  };
}

function HeroText({ talk }: { talk: Foredrag }) {
  return (
    <>
      <Link
        href="/foredrag"
        className="inline-flex min-h-11 items-center gap-2 text-sm font-semibold text-cream/85 hover:text-cream"
      >
        <ArrowLeft className="size-4" aria-hidden="true" />
        Alle foredrag
      </Link>
      <h1 className="mt-4 max-w-4xl font-display text-[clamp(3.25rem,8.5vw,8rem)] leading-[0.86]">
        {talk.title}
      </h1>
      <p className="mt-5 max-w-2xl text-xl leading-[1.5] text-cream/90 lg:text-2xl">
        {talk.tagline}
      </p>
    </>
  );
}

export default async function ForedragDetailPage({ params }: ForedragPageProps) {
  const { slug } = await params;
  const talk = getForedragBySlug(slug);

  if (!talk) {
    notFound();
  }

  const url = `${siteConfig.url}${getForedragHref(talk.slug)}`;
  const otherTalks = foredrag.filter((item) => item.slug !== talk.slug);
  const [aboutPhoto, takeawayPhoto, ctaPhoto] = talk.gallery;

  return (
    <>
      {talk.heroLayout === "split" ? (
        /* Split hero: for close-up photos where text on top would hide faces */
        <section className="grid bg-navy text-cream lg:min-h-[72vh] lg:grid-cols-[0.9fr_1.1fr]">
          <ForedragImage
            photo={talk.photo}
            className="aspect-[4/3] lg:order-2 lg:aspect-auto"
            sizes="(min-width: 1024px) 55vw, 100vw"
            priority
          />
          <div className="flex flex-col justify-end px-6 py-10 sm:px-10 lg:pl-[max(2rem,calc((100vw_-_1280px)/2_+_2rem))] lg:py-16 lg:pr-12">
            <HeroText talk={talk} />
          </div>
        </section>
      ) : (
        /* Full-bleed photo hero */
        <section className="relative isolate flex min-h-[520px] items-end overflow-hidden lg:min-h-[72vh]">
          <ForedragImage
            photo={talk.photo}
            className="absolute inset-0 -z-20"
            sizes="100vw"
            priority
          />
          <div
            aria-hidden="true"
            className="absolute inset-0 -z-10 bg-gradient-to-t from-navy-dark/90 via-navy-dark/40 to-navy-dark/10"
          />
          <Container className="pb-12 pt-32 text-cream lg:pb-20">
            <HeroText talk={talk} />
          </Container>
        </section>
      )}

      {/* Key facts, then summary */}
      <section className="bg-cream">
        <div className="border-b border-navy/10 bg-cream-dark">
          <Container className="py-3 lg:py-9">
            <ForedragFacts talk={talk} />
          </Container>
        </div>
        <Container className="pb-16 pt-12 lg:pb-24 lg:pt-16">
          <p className="max-w-3xl text-xl leading-[1.65] text-navy lg:text-2xl lg:leading-[1.6]">
            {talk.summary}
          </p>
          <div className="mt-8 flex flex-wrap items-center gap-3">
            <BookButton slug={talk.slug} className="h-12 px-6 text-[15px]">
              Få en pris på foredraget
            </BookButton>
            <ShareButtons title={talk.title} summary={talk.summary} url={url} />
          </div>
          <p className="mt-3 text-sm text-navy/65">
            Uforpligtende. I får en pris, før noget er aftalt.
          </p>
        </Container>
      </section>

      {/* About, with a tall photo */}
      <section className="bg-cream pb-16 lg:pb-28">
        <Container className="grid items-start gap-10 lg:grid-cols-[1.1fr_0.9fr] lg:gap-20">
          <div className="lg:pt-6">
            <h2 className="text-display-lg font-display text-navy">Om foredraget</h2>
            <div className="mt-6 flex flex-col gap-5 text-lg leading-[1.75] text-navy/80">
              {talk.body.map((part, index) =>
                typeof part === "string" ? (
                  <p key={index}>{part}</p>
                ) : (
                  <h3 key={index} className="mt-4 font-display text-[32px] leading-none text-navy">
                    {part.heading}
                  </h3>
                ),
              )}
            </div>
          </div>
          {aboutPhoto ? (
            <ForedragImage
              photo={aboutPhoto}
              className="aspect-[4/5]"
              sizes="(min-width: 1024px) 520px, 100vw"
            />
          ) : null}
        </Container>
      </section>

      {/* Takeaways next to a photo running to the edge */}
      <section className="grid bg-cream-light lg:grid-cols-2">
        {takeawayPhoto ? (
          <ForedragImage
            photo={takeawayPhoto}
            className="aspect-[16/10] lg:aspect-auto lg:min-h-[620px]"
            sizes="(min-width: 1024px) 50vw, 100vw"
          />
        ) : null}
        <div className="flex flex-col justify-center px-6 py-14 sm:px-10 lg:px-16 lg:py-20">
          <h2 className="text-display-lg font-display text-navy">Det får I med hjem</h2>
          <ol className="mt-8 max-w-lg">
            {talk.takeaways.map((takeaway, index) => (
              <li
                key={takeaway}
                className="flex gap-5 border-t border-navy/15 py-5 last:border-b"
              >
                <span className="font-display text-4xl leading-none text-coral">
                  {index + 1}
                </span>
                <span className="text-lg leading-relaxed text-navy/85">{takeaway}</span>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* Outline */}
      <section className="bg-cream py-16 lg:py-28">
        <Container>
          <h2 className="text-display-lg font-display text-navy">Sådan foregår det</h2>
          <ol className="mt-10 grid gap-10 sm:grid-cols-2 lg:mt-14 lg:grid-cols-4 lg:gap-8">
            {talk.outline.map((step, index) => (
              <li
                key={step.title}
                className="border-t-2 border-navy pt-5"
              >
                <span className="text-sm font-semibold text-coral-dark">
                  {String(index + 1).padStart(2, "0")}
                </span>
                <h3 className="mt-2 font-display text-[28px] leading-none text-navy">
                  {step.title}
                </h3>
                {step.text ? (
                  <p className="mt-3 text-base leading-relaxed text-navy/75">{step.text}</p>
                ) : null}
              </li>
            ))}
          </ol>
        </Container>
      </section>

      {/* Book CTA with photo */}
      <section className="bg-navy text-cream">
        <div className="grid lg:grid-cols-2">
          <div className="flex flex-col justify-center px-6 py-14 sm:px-10 lg:order-1 lg:px-16 lg:py-20">
            <h2 className="font-display text-[clamp(2.75rem,5vw,4.5rem)] leading-[0.92]">
              Skal vi komme forbi?
            </h2>
            <p className="mt-4 max-w-lg text-lg leading-relaxed text-cream/80">
              Skriv eller ring, så sender vi en pris, finder en dato og tilpasser
              foredraget til jer.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <BookButton slug={talk.slug} surface="dark" className="h-12 px-6 text-[15px]">
                Få en pris
              </BookButton>
              <SecondaryButton
                href={`tel:${siteConfig.phoneHref}`}
                surface="dark"
                className="h-12 px-6 text-[15px]"
              >
                Ring {siteConfig.phone}
              </SecondaryButton>
            </div>
          </div>
          {ctaPhoto ? (
            <ForedragImage
              photo={ctaPhoto}
              decorative
              className="aspect-[16/10] lg:order-2 lg:aspect-auto lg:min-h-[480px]"
              sizes="(min-width: 1024px) 50vw, 100vw"
            />
          ) : null}
        </div>
      </section>

      {/* Other talks */}
      {otherTalks.length > 0 ? (
        <section className="bg-cream py-16 lg:py-24">
          <Container>
            <h2 className="font-display text-4xl text-navy lg:text-5xl">Andre foredrag</h2>
            <ul className="mt-8 grid gap-6 md:grid-cols-2">
              {otherTalks.map((item) => (
                <li key={item.slug}>
                  <Link href={getForedragHref(item.slug)} className="group flex h-full flex-col gap-4">
                    <ForedragImage
                      photo={item.photo}
                      decorative
                      className="aspect-[16/10]"
                      sizes="(min-width: 768px) 600px, 100vw"
                    />
                    <h3 className="font-display text-[36px] leading-none text-navy">
                      {item.title}
                    </h3>
                    <p className="text-base leading-relaxed text-navy/75">{item.tagline}</p>
                    <span className="inline-flex items-center gap-2 text-sm font-semibold text-coral-dark">
                      {item.duration} · Se foredraget
                      <ArrowRight className="size-4 transition-transform group-hover:translate-x-0.5" aria-hidden="true" />
                    </span>
                  </Link>
                </li>
              ))}
            </ul>
          </Container>
        </section>
      ) : null}
    </>
  );
}
