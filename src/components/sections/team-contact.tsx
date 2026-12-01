import Image from "next/image";
import { Mail, Phone } from "lucide-react";

import { Container } from "@/components/layout/container";

const people = [
  {
    name: "Mikael Espensen",
    email: "mikael@karmanaut.dk",
    phone: "28 86 45 88",
    phoneHref: "+4528864588",
    photo: { src: "/foto/team/mikael.jpg", width: 900, height: 1125 },
  },
  {
    name: "Charlotte Espensen",
    email: "charlotte@karmanaut.dk",
    phone: "28 55 47 31",
    phoneHref: "+4528554731",
    photo: { src: "/foto/team/charlotte.jpg", width: 800, height: 1000 },
  },
] as const;

/** Mikael and Charlotte, each with a photo and direct contact details. */
export function TeamContact() {
  return (
    <section className="bg-cream pb-14 pt-6 lg:pb-20 lg:pt-10">
      <Container>
        <h2 className="border-b-2 border-navy pb-3.5 font-display text-[40px] leading-none text-navy lg:text-5xl">
          Ring eller skriv direkte
        </h2>
        <ul className="mt-8 grid gap-10 sm:grid-cols-2 lg:gap-16">
          {people.map((person) => (
            <li key={person.email} className="grid grid-cols-[minmax(0,0.8fr)_minmax(0,1fr)] items-end gap-5 lg:gap-8">
              <div className="relative aspect-[4/5] overflow-hidden bg-cream-dark">
                <Image
                  src={person.photo.src}
                  alt={person.name}
                  fill
                  sizes="(min-width: 1024px) 260px, 40vw"
                  className="object-cover"
                />
              </div>
              <div className="flex min-w-0 flex-col gap-3 pb-1">
                <h3 className="font-display text-[34px] leading-[0.95] text-navy lg:text-[40px]">
                  {person.name}
                </h3>
                <a
                  href={`mailto:${person.email}`}
                  className="group flex min-h-11 items-center gap-3 text-navy/80 hover:text-navy"
                >
                  <Mail className="size-5 shrink-0 text-coral" strokeWidth={1.75} aria-hidden="true" />
                  {/* Let long addresses wrap at the @, not mid-word. */}
                  <span className="min-w-0 text-base [overflow-wrap:anywhere] group-hover:underline">
                    {person.email.split("@")[0]}
                    <wbr />@{person.email.split("@")[1]}
                  </span>
                </a>
                <a
                  href={`tel:${person.phoneHref}`}
                  className="group -mt-2 flex min-h-11 items-center gap-3 text-navy/80 hover:text-navy"
                >
                  <Phone className="size-5 shrink-0 text-coral" strokeWidth={1.75} aria-hidden="true" />
                  <span className="text-base group-hover:underline">{person.phone}</span>
                </a>
              </div>
            </li>
          ))}
        </ul>
      </Container>
    </section>
  );
}
