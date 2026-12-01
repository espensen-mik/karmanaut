import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";

import { ForedragImage } from "@/components/foredrag/foredrag-image";
import { Container } from "@/components/layout/container";
import { AccentButton, SecondaryButton } from "@/components/ui/button";
import {
  getKarmaPillarBySlug,
  karmaPillars,
  karmaPillarsWithHref,
} from "@/lib/constants/karma-pillars";

type KarmaPillarPageProps = {
  params: Promise<{ slug: string }>;
};

export function generateStaticParams() {
  return karmaPillars.map((pillar) => ({ slug: pillar.slug }));
}

export async function generateMetadata({
  params,
}: KarmaPillarPageProps): Promise<Metadata> {
  const { slug } = await params;
  const pillar = getKarmaPillarBySlug(slug);

  if (!pillar) {
    return { title: "Karma er..." };
  }

  return {
    title: `${pillar.title} | Karma er...`,
    description: pillar.description,
  };
}

/** Lines up section content with the 1280px container on wide screens. */
const edgePadding =
  "px-6 sm:px-10 lg:pl-[max(2rem,calc((100vw_-_1280px)/2_+_2rem))] lg:pr-16";

export default async function KarmaPillarPage({ params }: KarmaPillarPageProps) {
  const { slug } = await params;
  const pillar = getKarmaPillarBySlug(slug);

  if (!pillar) {
    notFound();
  }

  const otherPillars = karmaPillarsWithHref.filter((other) => other.slug !== pillar.slug);

  return (
    <article>
      {/* Hero: text on navy beside the photo, like the talk pages */}
      <header className="grid bg-navy text-cream lg:min-h-[64vh] lg:grid-cols-[1fr_1.1fr]">
        <ForedragImage
          photo={pillar.photo}
          className="aspect-[4/3] w-full lg:order-2 lg:aspect-auto"
          sizes="(min-width: 1024px) 52vw, 100vw"
          priority
        />
        <div className={`flex flex-col justify-end gap-6 py-12 lg:py-20 ${edgePadding}`}>
          <div className="flex items-center gap-4">
            <span className="flex size-14 shrink-0 items-center justify-center rounded-full bg-cream p-1.5">
              <Image
                src={pillar.icon}
                alt=""
                width={112}
                height={112}
                aria-hidden="true"
                className="size-full object-contain"
              />
            </span>
            <p className="text-xs font-semibold uppercase tracking-[0.22em] text-coral-light">
              Karma er…
            </p>
          </div>
          <h1 className="font-display text-[clamp(3.25rem,8vw,8rem)] leading-[0.86]">
            {pillar.title}
          </h1>
          <p className="max-w-xl text-lg leading-[1.6] text-cream/85 lg:text-xl">
            {pillar.lead ?? pillar.description}
          </p>
          <div className="mt-2 flex flex-wrap gap-3">
            <AccentButton href="/kontakt" className="h-12 px-6 text-[15px]">
              Kontakt os
            </AccentButton>
            {pillar.helpWith ? (
              <SecondaryButton href="#det-kan-vi" surface="dark" className="h-12 px-6 text-[15px]">
                Det kan vi hjælpe med
              </SecondaryButton>
            ) : null}
          </div>
        </div>
      </header>

      {/* What we help with */}
      {pillar.helpWith ? (
        <section id="det-kan-vi" className="scroll-mt-24 border-b border-navy/10 bg-cream-dark">
          <Container className="py-7 lg:py-9">
            <p className="text-xs font-semibold uppercase tracking-[0.16em] text-navy/65">
              Vi kan fx hjælpe med
            </p>
            <ul className="mt-4 grid sm:grid-cols-2 sm:gap-x-8 xl:grid-cols-4">
              {pillar.helpWith.map((item, index) => (
                <li
                  key={item}
                  className="flex min-w-0 items-baseline gap-3.5 border-t border-navy/15 py-3.5"
                >
                  <span className="font-display text-[32px] leading-none text-coral">
                    {String(index + 1).padStart(2, "0")}
                  </span>
                  <span className="min-w-0 text-[17px] font-medium text-navy [overflow-wrap:anywhere]">{item}</span>
                </li>
              ))}
            </ul>
          </Container>
        </section>
      ) : null}

      {/* Main text: the big line beside the body */}
      <section className="bg-cream py-16 lg:py-28">
        <Container className="grid gap-8 lg:grid-cols-[0.9fr_1.1fr] lg:gap-24">
          <h2 className="font-display text-[clamp(2.5rem,4.4vw,4rem)] leading-[0.95] text-navy">
            {pillar.contentTitle}
          </h2>
          <div className="flex max-w-[640px] flex-col gap-5 text-lg leading-[1.8] text-navy/80">
            {pillar.body.map((paragraph, index) => (
              <p key={index}>{paragraph}</p>
            ))}
          </div>
        </Container>
      </section>

      {/* Track record */}
      {pillar.track ? (
        <section className="grid bg-cream-light lg:grid-cols-2">
          <ForedragImage
            photo={pillar.track.photo}
            className="aspect-[16/10] lg:aspect-auto lg:min-h-[620px]"
            sizes="(min-width: 1024px) 50vw, 100vw"
          />
          <div className="flex flex-col justify-center px-6 py-14 sm:px-10 lg:px-16 lg:py-20">
            <h2 className="font-display text-[clamp(2.75rem,4.6vw,4rem)] leading-[0.92] text-navy">
              {pillar.track.title}
            </h2>
            <ul className="mt-7 max-w-lg">
              {pillar.track.items.map((item) => (
                <li
                  key={item}
                  className="border-t border-navy/15 py-3.5 text-[17px] leading-relaxed text-navy last:border-b"
                >
                  {item}
                </li>
              ))}
            </ul>
            <Link
              href="/cases"
              className="mt-6 self-start border-b-2 border-coral pb-0.5 text-[15px] font-semibold text-navy hover:text-coral-dark"
            >
              Se vores cases →
            </Link>
          </div>
        </section>
      ) : null}

      {/* Statement */}
      {pillar.statement ? (
        <section className="bg-cream py-16 lg:py-32">
          <Container>
            <p className="max-w-[1000px] text-[clamp(1.6rem,2.8vw,2.4rem)] font-medium leading-[1.35] text-navy">
              {pillar.statement.text}
              {pillar.statement.aside ? (
                <span className="text-navy/55"> {pillar.statement.aside}</span>
              ) : null}
            </p>
            {pillar.statement.paragraphs?.map((paragraph, index) => (
              <p key={index} className="mt-7 max-w-[640px] text-lg leading-[1.8] text-navy/80">
                {paragraph}
              </p>
            ))}
          </Container>
        </section>
      ) : null}

      {/* Closing: the product's spotlight, or an invitation to talk */}
      <section className="grid bg-navy text-cream lg:grid-cols-[1.1fr_0.9fr]">
        <div className={`flex flex-col justify-center gap-5 py-14 lg:py-24 ${edgePadding}`}>
          {pillar.spotlight ? (
            <>
              {pillar.spotlight.eyebrow ? (
                <p className="text-xs font-semibold uppercase tracking-[0.22em] text-coral-light">
                  {pillar.spotlight.eyebrow}
                </p>
              ) : null}
              <h2 className="font-display text-[clamp(3rem,6vw,5.5rem)] leading-[0.9]">
                {pillar.spotlight.title}
              </h2>
              {pillar.spotlight.paragraphs.map((paragraph, index) => (
                <p key={index} className="max-w-xl text-lg leading-[1.75] text-cream/85">
                  {paragraph}
                </p>
              ))}
              {pillar.spotlight.closing ? (
                <p className="mt-2 max-w-xl font-display text-[32px] leading-none">
                  {pillar.spotlight.closing}
                </p>
              ) : null}
              <AccentButton href="/kontakt" className="mt-3 h-12 self-start px-6 text-[15px]">
                {pillar.spotlight.cta}
              </AccentButton>
            </>
          ) : (
            <>
              <h2 className="font-display text-[clamp(3rem,6vw,5.5rem)] leading-[0.9]">
                Skal vi tage en snak?
              </h2>
              <p className="max-w-xl text-lg leading-[1.75] text-cream/85">
                Fortæl os, hvor skoen trykker. Så kommer vi med et bud.
              </p>
              <AccentButton href="/kontakt" className="mt-3 h-12 self-start px-6 text-[15px]">
                Kontakt os
              </AccentButton>
            </>
          )}
        </div>
        <ForedragImage
          photo={pillar.sidePhoto}
          decorative
          className="aspect-[16/10] lg:aspect-auto lg:min-h-[520px]"
          sizes="(min-width: 1024px) 45vw, 100vw"
        />
      </section>

      {/* The other products */}
      <section className="bg-cream py-16 lg:py-24">
        <Container>
          <h2 className="border-b-2 border-navy pb-3.5 font-display text-[44px] leading-none text-navy">
            Karma er også…
          </h2>
          <ul className="grid sm:grid-cols-2 sm:gap-x-8 lg:grid-cols-4">
            {otherPillars.map((other) => (
              <li key={other.slug} className="border-b border-navy/15">
                <Link href={other.href} className="group flex items-center gap-3.5 py-5">
                  <Image
                    src={other.icon}
                    alt=""
                    width={128}
                    height={128}
                    aria-hidden="true"
                    className="size-16 shrink-0 object-contain"
                  />
                  <span className="flex flex-col gap-0.5">
                    <span className="font-display text-[28px] leading-none text-navy group-hover:text-coral-dark">
                      {other.title}
                    </span>
                    <span className="text-sm leading-snug text-navy/70">
                      {other.navDescription}
                    </span>
                  </span>
                </Link>
              </li>
            ))}
          </ul>
        </Container>
      </section>
    </article>
  );
}
