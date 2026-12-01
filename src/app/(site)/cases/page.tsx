import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight } from "lucide-react";

import { ForedragImage } from "@/components/foredrag/foredrag-image";
import { Container } from "@/components/layout/container";
import { PrimaryButton } from "@/components/ui/button";
import { cases, getCaseHref } from "@/lib/constants/cases";

const description =
  "Udvalgte projekter, hvor Karmanaut har skabt karma sammen med kunder, klubber og mennesker.";

export const metadata: Metadata = {
  title: "Cases",
  description,
  alternates: { canonical: "/cases" },
};

export default function CasesPage() {
  return (
    <>
      <section className="bg-cream pb-10 pt-14 lg:pb-14 lg:pt-24">
        <Container>
          <h1 className="font-display text-[clamp(4rem,10vw,9rem)] leading-[0.85] text-navy">
            Cases
          </h1>
          <p className="mt-6 max-w-2xl text-lg leading-[1.7] text-navy/75 lg:text-xl">
            Projekter, hvor vi har skabt noget sammen med andre. Læs historierne
            bag — fra den første idé til det, der skete bagefter.
          </p>
        </Container>
      </section>

      <section className="bg-cream pb-20 lg:pb-28">
        <Container>
          <ul className="border-t-2 border-navy">
            {cases.map((item, index) => (
              <li key={item.slug} className="border-b border-navy/15">
                <Link
                  href={getCaseHref(item.slug)}
                  className="group grid gap-6 py-8 lg:grid-cols-[7fr_5fr] lg:gap-12 lg:py-12"
                >
                  <ForedragImage
                    photo={item.photo}
                    decorative
                    className="aspect-[16/10]"
                    sizes="(min-width: 1024px) 700px, 100vw"
                  />
                  <div className="flex flex-col">
                    <div className="flex items-center gap-3 text-xs font-semibold uppercase tracking-[0.14em] text-coral-dark">
                      <span>{String(index + 1).padStart(2, "0")}</span>
                      <span aria-hidden="true" className="h-px flex-1 bg-navy/15" />
                      <span className="text-navy/70">{item.client}</span>
                    </div>
                    <h2 className="mt-4 font-display text-[clamp(2.5rem,4.5vw,3.75rem)] leading-[0.92] text-navy transition-colors duration-200 group-hover:text-coral-dark">
                      {item.title}
                    </h2>
                    <p className="mt-4 text-lg leading-relaxed text-navy/80">{item.summary}</p>
                    <p className="mt-4 text-sm text-navy/60">
                      {item.services.join(" · ")} · {item.year}
                    </p>
                    <span className="mt-auto inline-flex items-center gap-2 pt-6 text-[15px] font-semibold text-navy">
                      Læs casen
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

      <section className="bg-navy py-16 text-cream lg:py-24">
        <Container className="flex flex-wrap items-end justify-between gap-8">
          <div className="max-w-2xl">
            <h2 className="font-display text-[clamp(2.75rem,5vw,4.5rem)] leading-[0.92]">
              Skal jeres projekt være den næste case?
            </h2>
            <p className="mt-4 text-lg leading-relaxed text-cream/80">
              Fortæl os om jeres idé — stor eller lille. Så finder vi ud af,
              hvordan der kommer karma i den.
            </p>
          </div>
          <PrimaryButton href="/kontakt" surface="dark" className="h-12 px-6 text-[15px]">
            Kontakt os
          </PrimaryButton>
        </Container>
      </section>
    </>
  );
}
