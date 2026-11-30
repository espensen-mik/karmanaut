"use client";

import { useState } from "react";
import { Check, Link2, Mail } from "lucide-react";

import { cn } from "@/lib/utils/cn";

type ShareButtonsProps = {
  title: string;
  summary: string;
  url: string;
  className?: string;
};

export function ShareButtons({ title, summary, url, className }: ShareButtonsProps) {
  const [copied, setCopied] = useState(false);

  const mailHref = `mailto:?subject=${encodeURIComponent(
    `Foredrag: ${title}`,
  )}&body=${encodeURIComponent(
    `Hej\n\nJeg faldt over dette foredrag fra Karmanaut, som måske kunne være noget for os:\n\n${title}\n${summary}\n\nLæs mere her: ${url}\n`,
  )}`;

  async function handleShare() {
    if (typeof navigator !== "undefined" && navigator.share) {
      try {
        await navigator.share({ title, text: summary, url });
        return;
      } catch {
        // The person closed the share sheet; fall back to copying.
      }
    }

    try {
      await navigator.clipboard.writeText(url);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2500);
    } catch {
      window.prompt("Kopiér linket:", url);
    }
  }

  const buttonClasses =
    // Same shape and height as the site's primary button next to it.
    "inline-flex h-12 items-center gap-2 rounded-[var(--radius-button)] border border-navy/25 px-5 text-[15px] font-semibold text-navy transition-colors duration-200 hover:border-navy hover:bg-navy hover:text-cream";

  return (
    <div className={cn("flex flex-wrap gap-2", className)}>
      <button type="button" onClick={handleShare} className={buttonClasses}>
        {copied ? (
          <Check className="size-4" aria-hidden="true" />
        ) : (
          <Link2 className="size-4" aria-hidden="true" />
        )}
        <span aria-live="polite">{copied ? "Link kopieret" : "Del med en kollega"}</span>
      </button>
      <a href={mailHref} className={buttonClasses}>
        <Mail className="size-4" aria-hidden="true" />
        Send på mail
      </a>
    </div>
  );
}
