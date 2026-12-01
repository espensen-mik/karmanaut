import type { Metadata } from "next";

import { Container } from "@/components/layout/container";
import { Section } from "@/components/layout/section";
import { ContactCard } from "@/components/cards/contact-card";
import { KontaktHero } from "@/components/hero/kontakt-hero";
import { InquiryForm } from "@/components/sections/inquiry-form";
import { TeamContact } from "@/components/sections/team-contact";
import { getForedragBySlug } from "@/lib/constants/foredrag";

export const metadata: Metadata = {
  title: "Kontakt",
  description: "Kontakt Karmanaut — vi glæder os til at høre fra dig.",
};

type KontaktPageProps = {
  searchParams: Promise<{ [key: string]: string | string[] | undefined }>;
};

export default async function KontaktPage({ searchParams }: KontaktPageProps) {
  // "Book foredraget" links here with ?foredrag=<slug>. Only known talks count.
  const { foredrag: slug } = await searchParams;
  const talk = typeof slug === "string" ? getForedragBySlug(slug) : undefined;

  return (
    <>
      <KontaktHero
        eyebrow="Kontakt"
        title="Lad os tage en snak"
        description="Uanset om du er nysgerrig på Karma, foredrag eller noget helt tredje — vi er klar til en uforpligtende samtale."
      />

      <TeamContact />

      <Section
        animate={false}
        spacing="compact"
        className="bg-cream pt-4 pb-16 lg:pt-6 lg:pb-20"
      >
        <Container className="grid gap-10 lg:grid-cols-[0.9fr_1.1fr] lg:gap-24">
          <ContactCard />
          <div className="lg:border-l lg:border-navy/10 lg:pl-16">
            <InquiryForm
              foredrag={talk ? { slug: talk.slug, title: talk.title } : undefined}
            />
          </div>
        </Container>
      </Section>
    </>
  );
}
