import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, Clock, Users } from "lucide-react";

import { BookButton } from "@/components/foredrag/book-button";
import { ForedragImage } from "@/components/foredrag/foredrag-image";
import { Container } from "@/components/layout/container";
import { PrimaryButton, SecondaryButton } from "@/components/ui/button";
import {
  foredrag,
  foredragPhotos,
  getForedragHref,
} from "@/lib/constants/foredrag";
import { siteConfig } from "@/lib/constants/site";

const description =
  "Karmanautiske foredrag om karma, fællesskab og kreativitet — med varme, energi og konkrete takeaways.";

export const metadata: Metadata = {
  title: "Foredrag",
  description,
  alternates: { canonical: "/foredrag" },
  openGraph: {
    type: "website",
    locale: "da_DK",
    url: `${siteConfig.url}/foredrag`,
    siteName: siteConfig.name,
    title: "Foredrag | Karmanaut",
    description,
    images: [
      {
        url: foredragPhotos.scene.src,
        width: foredragPhotos.scene.width,
        height: foredragPhotos.scene.height,
        alt: foredragPhotos.scene.alt,
      },
    ],
  },
};

const steps = [
  {
    title: "Vælg et foredrag",
    text: "Find det, der passer til jeres arrangement — eller fortæl os, hvad I står og mangler.",
  },
  {
    title: "Vi tager en snak",
    text: "Vi hører om publikum, rammer og formål og sender jer en pris. Først når den er på plads, aftaler vi noget.",
  },
  {
    title: "Vi kommer med karma",
    text: "Vi dukker op med energi, historier og noget, I kan bruge bagefter.",
  },
];

export default function ForedragPage() {
  return (
    <>
      {/* Full-bleed photo hero */}
      <section className="relative isolate flex min-h-[560px] items-end overflow-hidden lg:min-h-[78vh]">
        <ForedragImage
          photo={foredragPhotos.scene}
          className="absolute inset-0 -z-20"
          sizes="100vw"
          priority
        />
        <div
          aria-hidden="true"
          className="absolute inset-0 -z-10 bg-gradient-to-t from-navy-dark/90 via-navy-dark/45 to-navy-dark/0 lg:bg-gradient-to-r lg:from-navy-dark/90 lg:via-navy-dark/55 lg:to-transparent"
        />
        <Container className="pb-12 pt-40 text-cream lg:pb-20">
          <h1 className="max-w-3xl font-display text-[clamp(3.25rem,8vw,7.5rem)] leading-[0.88]">
            Foredrag der sætter <span className="text-coral-light">karma</span> i bevægelse
          </h1>
          <p className="mt-6 max-w-xl text-lg leading-[1.65] text-cream/90 lg:text-xl">
            Personlige, energiske foredrag om at gøre gode ting med gode
            mennesker. Ingen tomme floskler — bare historier, der rører, og
            greb, der kan bruges.
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            <PrimaryButton href="#foredragene" surface="dark" className="h-12 px-6 text-[15px]">
              Se foredragene
            </PrimaryButton>
            <BookButton variant="secondary" surface="dark" className="h-12 px-6 text-[15px]">
              Få en pris
            </BookButton>
          </div>
        </Container>
      </section>

      {/* Who's on stage */}
      <section className="bg-cream py-16 lg:py-28">
        <Container className="grid items-center gap-12 lg:grid-cols-2 lg:gap-20">
          <div>
            <h2 className="text-display-lg font-display text-navy">
              Mød os på scenen
            </h2>
            <p className="mt-6 max-w-xl text-lg leading-[1.75] text-navy/80">
              Mikael &amp; Charlotte Espensen har 20 års erfaring fra
              reklamebranchen og er nogle af hovedkræfterne bag LykkeLiga —
              Danmarks Lykkeligste Håndboldliga. På scenen deler de historier,
              der rører, og erfaringer, der kan bruges.
            </p>
            <p className="mt-4 max-w-xl text-lg leading-[1.75] text-navy/80">
              Nogle gange som foredrag for en fuld sal. Andre gange tæt på, rundt
              om bordet, med plads til at tænke højt.
            </p>
          </div>
          <div className="grid grid-cols-2 gap-4">
            <ForedragImage
              photo={foredragPhotos.portraet}
              className="aspect-[3/4]"
              sizes="(min-width: 1024px) 300px, 50vw"
            />
            <ForedragImage
              photo={foredragPhotos.charlotte}
              className="mt-12 aspect-[3/4]"
              sizes="(min-width: 1024px) 300px, 50vw"
            />
          </div>
        </Container>
      </section>

      {/* Talks — a compact grid that stays easy to scan with 6–7 talks */}
      <section id="foredragene" className="scroll-mt-24 bg-cream-light py-16 lg:py-24">
        <Container>
          <div className="flex flex-wrap items-end justify-between gap-4 border-b-2 border-navy pb-5">
            <h2 className="text-display-lg font-display text-navy">Vælg et foredrag</h2>
            <p className="text-sm font-semibold text-navy/70">
              {foredrag.length} foredrag · nemme at sende videre til kollegerne
            </p>
          </div>

          <ul className="mt-6 grid divide-y divide-navy/15 sm:mt-10 sm:grid-cols-2 sm:gap-x-8 sm:gap-y-12 sm:divide-y-0 lg:mt-12 lg:grid-cols-3">
            {foredrag.map((talk, index) => (
              <li key={talk.slug} className="py-5 first:pt-0 sm:py-0">
                <Link
                  href={getForedragHref(talk.slug)}
                  className="group flex h-full gap-4 sm:flex-col sm:gap-0"
                >
                  <ForedragImage
                    photo={talk.photo}
                    decorative
                    className="aspect-square w-28 shrink-0 sm:aspect-[3/2] sm:w-auto"
                    sizes="(min-width: 1024px) 400px, (min-width: 640px) 50vw, 112px"
                  />
                  <div className="flex min-w-0 flex-1 flex-col">
                    <div className="flex items-center gap-3 text-xs font-semibold uppercase tracking-[0.14em] text-coral-dark sm:mt-4">
                      <span>{String(index + 1).padStart(2, "0")}</span>
                      <span aria-hidden="true" className="h-px flex-1 bg-navy/15" />
                      <span className="inline-flex items-center gap-1.5 text-navy/70">
                        <Clock className="size-3.5" aria-hidden="true" />
                        {talk.duration}
                      </span>
                    </div>
                    <h3 className="mt-2 font-display text-[28px] leading-[0.95] text-navy transition-colors duration-200 group-hover:text-coral-dark sm:mt-3 sm:text-[34px]">
                      {talk.title}
                    </h3>
                    <p className="mt-1.5 line-clamp-2 text-[15px] leading-snug text-navy/75 sm:mt-2 sm:text-base sm:leading-relaxed">
                      {talk.tagline}
                    </p>
                    <p className="mt-3 hidden items-start gap-1.5 text-sm text-navy/60 sm:flex">
                      <Users className="mt-0.5 size-3.5 shrink-0" aria-hidden="true" />
                      {talk.audience.join(" · ")}
                    </p>
                    <span className="mt-auto hidden items-center gap-2 pt-4 text-sm font-semibold text-navy sm:inline-flex">
                      Se foredraget
                      <ArrowRight
                        className="size-4 text-coral transition-transform duration-200 group-hover:translate-x-1"
                        aria-hidden="true"
                      />
                    </span>
                  </div>
                </Link>
              </li>
            ))}
          </ul>
        </Container>
      </section>

      {/* Photo mosaic */}
      <section aria-label="Billeder fra vores foredrag og workshops" className="bg-cream">
        <div className="grid grid-cols-2 gap-1.5 lg:grid-cols-4">
          <ForedragImage
            photo={foredragPhotos.workshop}
            className="col-span-2 aspect-[16/10] lg:row-span-2 lg:aspect-auto"
            sizes="(min-width: 1024px) 50vw, 100vw"
          />
          <ForedragImage
            photo={foredragPhotos.charlotteWorkshop}
            className="aspect-square lg:col-span-2 lg:aspect-[16/9]"
            sizes="(min-width: 1024px) 50vw, 50vw"
          />
          <ForedragImage
            photo={foredragPhotos.aalborg}
            className="aspect-square"
            sizes="(min-width: 1024px) 25vw, 50vw"
          />
          <ForedragImage
            photo={foredragPhotos.sal}
            className="col-span-2 aspect-[16/9] lg:col-span-1 lg:aspect-square"
            sizes="(min-width: 1024px) 25vw, 100vw"
          />
        </div>
      </section>

      {/* How booking works */}
      <section className="bg-cream py-16 lg:py-28">
        <Container>
          <h2 className="text-display-lg font-display text-navy">Sådan booker I</h2>
          <ol className="mt-10 grid gap-10 md:grid-cols-3 md:gap-12 lg:mt-14">
            {steps.map((step, index) => (
              <li key={step.title} className="border-t-2 border-navy pt-6">
                <span className="font-display text-4xl text-coral">{index + 1}</span>
                <h3 className="mt-3 font-display text-3xl text-navy">{step.title}</h3>
                <p className="mt-2 text-base leading-relaxed text-navy/75">{step.text}</p>
              </li>
            ))}
          </ol>
        </Container>
      </section>

      {/* CTA with photo */}
      <section className="bg-navy text-cream">
        <div className="grid lg:grid-cols-2">
          <ForedragImage
            photo={foredragPhotos.charlotte}
            decorative
            className="aspect-[16/10] lg:aspect-auto lg:min-h-[480px]"
            sizes="(min-width: 1024px) 50vw, 100vw"
          />
          <div className="flex flex-col justify-center px-6 py-14 sm:px-10 lg:px-16 lg:py-20">
            <h2 className="font-display text-[clamp(2.75rem,5vw,4.5rem)] leading-[0.92]">
              Skal foredraget skræddersys?
            </h2>
            <p className="mt-4 max-w-lg text-lg leading-relaxed text-cream/80">
              Vi tilpasser gerne indhold og længde til jeres dag, jeres folk og
              jeres udfordringer.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <PrimaryButton href="/kontakt" surface="dark" className="h-12 px-6 text-[15px]">
                Kontakt os
              </PrimaryButton>
              <SecondaryButton
                href={`tel:${siteConfig.phoneHref}`}
                surface="dark"
                className="h-12 px-6 text-[15px]"
              >
                Ring {siteConfig.phone}
              </SecondaryButton>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
