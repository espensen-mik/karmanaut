import { Clock, Mic, Presentation, Users, UsersRound } from "lucide-react";

import type { Foredrag } from "@/lib/constants/foredrag";
import { cn } from "@/lib/utils/cn";

type ForedragFactsProps = {
  talk: Foredrag;
  className?: string;
};

/** The key facts a colleague needs to decide: who, how long, what format. */
export function ForedragFacts({ talk, className }: ForedragFactsProps) {
  const facts = [
    { icon: Users, label: "Målgruppe", value: talk.audience.join(", ") },
    { icon: Clock, label: "Varighed", value: talk.duration },
    { icon: Presentation, label: "Format", value: talk.format },
    { icon: UsersRound, label: "Deltagere", value: talk.participants },
    { icon: Mic, label: "Foredragsholder", value: talk.speakers },
  ];

  return (
    <dl
      className={cn(
        "grid grid-cols-2 gap-x-8 sm:grid-cols-3 lg:grid-cols-5 lg:gap-x-0",
        className,
      )}
    >
      {facts.map(({ icon: Icon, label, value }) => (
        <div
          key={label}
          className="flex gap-3 border-t border-navy/15 py-5 first:border-t-0 lg:border-l lg:border-t-0 lg:px-6 lg:py-1 lg:first:border-l-0 lg:first:pl-0 [&:nth-child(2)]:border-t-0 sm:[&:nth-child(3)]:border-t-0"
        >
          <Icon
            className="mt-0.5 size-5 shrink-0 text-coral"
            strokeWidth={1.75}
            aria-hidden="true"
          />
          <div>
            <dt className="text-xs font-semibold uppercase tracking-[0.14em] text-navy/60">
              {label}
            </dt>
            <dd className="mt-1.5 text-base leading-snug text-navy">{value}</dd>
          </div>
        </div>
      ))}
    </dl>
  );
}
