import type { Metadata } from "next";
import Image from "next/image";
import { notFound } from "next/navigation";

import { PageHero } from "@/components/hero/page-hero";
import { Container } from "@/components/layout/container";
import { Section } from "@/components/layout/section";
import { ContentBlock } from "@/components/sections/content-block";
import { PrimaryButton } from "@/components/ui/button";
import {
  getKarmaPillarBySlug,
  karmaPillars,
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

export default async function KarmaPillarPage({ params }: KarmaPillarPageProps) {
  const { slug } = await params;
  const pillar = getKarmaPillarBySlug(slug);

  if (!pillar) {
    notFound();
  }

  return (
    <>
      <PageHero
        eyebrow="Karma er…"
        title={pillar.title}
        description={pillar.description}
      />

      {"intro" in pillar ? (
        <Section spacing="compact" className="bg-cream pt-0 lg:pt-0">
          <Container>
            <div className="max-w-3xl space-y-5 text-lg leading-[1.8] text-navy/70">
              {pillar.intro.paragraphs.map((paragraph, index) => (
                <p key={index}>{paragraph}</p>
              ))}
              <div className="pt-3">
                <p className="font-semibold text-navy">{pillar.intro.listTitle}</p>
                <ul className="mt-4 border-t border-navy/15">
                  {pillar.intro.list.map((item) => (
                    <li
                      key={item}
                      className="flex items-center gap-4 border-b border-navy/15 py-3.5 text-navy"
                    >
                      <span aria-hidden="true" className="size-2 shrink-0 rounded-full bg-coral" />
                      {item}
                    </li>
                  ))}
                </ul>
              </div>
              <div className="space-y-5 pt-3">
                {pillar.intro.outro.map((paragraph, index) => (
                  <p key={index}>{paragraph}</p>
                ))}
              </div>
            </div>
          </Container>
        </Section>
      ) : null}

      <ContentBlock
        title={pillar.contentTitle}
        className="bg-cream-light"
        leading={
          <Image
            src={pillar.icon}
            alt=""
            width={96}
            height={96}
            aria-hidden="true"
            className="size-20 object-contain sm:size-24"
          />
        }
      >
        {pillar.body.map((paragraph, index) => (
          <p key={index}>{paragraph}</p>
        ))}
        <PrimaryButton href="/kontakt" className="mt-3 w-fit">
          Kontakt os
        </PrimaryButton>
      </ContentBlock>
    </>
  );
}
