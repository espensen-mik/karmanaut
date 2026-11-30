"use client";

import { useState } from "react";
import Link from "next/link";
import { Mic } from "lucide-react";

import { PrimaryButton } from "@/components/ui/button";
import { getForedragHref } from "@/lib/constants/foredrag";
import { cn } from "@/lib/utils/cn";

type FormStatus = "idle" | "loading" | "success" | "error";

type InquiryFormProps = {
  /** Set when the visitor came from a talk's "Book foredraget" button. */
  foredrag?: { slug: string; title: string };
};

export function InquiryForm({ foredrag }: InquiryFormProps) {
  const [status, setStatus] = useState<FormStatus>("idle");
  const [errorMessage, setErrorMessage] = useState("");

  async function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setStatus("loading");
    setErrorMessage("");

    const form = event.currentTarget;
    const formData = new FormData(form);

    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: formData.get("name"),
          organization: formData.get("organization"),
          email: formData.get("email"),
          message: formData.get("message"),
          website: formData.get("website"),
          source: foredrag ? `foredrag:${foredrag.slug}` : "kontakt",
        }),
      });

      const data = (await response.json()) as { error?: string };

      if (!response.ok) {
        throw new Error(data.error ?? "Kunne ikke sende beskeden.");
      }

      form.reset();
      setStatus("success");
    } catch (error) {
      setStatus("error");
      setErrorMessage(
        error instanceof Error
          ? error.message
          : "Kunne ikke sende beskeden. Prøv igen senere.",
      );
    }
  }

  return (
    <div id="forespoergsel" className="scroll-mt-28 py-4">
      <p className="eyebrow mb-4">Skriv til os</p>
      <h2 className="mb-8 font-display text-display-lg text-navy">
        {foredrag ? "Book foredraget" : "Send en forespørgsel"}
      </h2>
      {foredrag ? (
        <div className="mb-8 flex items-start gap-3 border-l-2 border-coral bg-cream-dark/70 px-4 py-3">
          <Mic className="mt-0.5 size-5 shrink-0 text-coral" strokeWidth={1.75} aria-hidden="true" />
          <p className="text-sm leading-relaxed text-navy">
            Du spørger til foredraget{" "}
            <Link
              href={getForedragHref(foredrag.slug)}
              className="font-semibold underline decoration-coral underline-offset-4"
            >
              {foredrag.title}
            </Link>
            . Fortæl os gerne dato, sted og hvor mange I er.
          </p>
        </div>
      ) : null}
      <form className="relative space-y-6" onSubmit={handleSubmit}>
        <div
          aria-hidden="true"
          className="pointer-events-none absolute left-[-9999px] h-0 w-0 overflow-hidden opacity-0"
        >
          <label htmlFor="website">Website</label>
          <input
            id="website"
            name="website"
            type="text"
            tabIndex={-1}
            autoComplete="off"
            defaultValue=""
          />
        </div>
        <div className="space-y-2">
          <label htmlFor="name" className="text-sm font-medium text-navy/80">
            Navn
          </label>
          <input
            id="name"
            name="name"
            type="text"
            required
            disabled={status === "loading"}
            placeholder="Dit navn"
            className="h-12 w-full border-b border-navy/15 bg-transparent px-1 text-navy outline-none transition-all duration-200 placeholder:text-navy/30 focus:border-coral disabled:opacity-60"
          />
        </div>
        <div className="space-y-2">
          <label
            htmlFor="organization"
            className="text-sm font-medium text-navy/80"
          >
            Jeg kommer fra
          </label>
          <input
            id="organization"
            name="organization"
            type="text"
            disabled={status === "loading"}
            placeholder="Firma eller organisation"
            className="h-12 w-full border-b border-navy/15 bg-transparent px-1 text-navy outline-none transition-all duration-200 placeholder:text-navy/30 focus:border-coral disabled:opacity-60"
          />
        </div>
        <div className="space-y-2">
          <label htmlFor="email" className="text-sm font-medium text-navy/80">
            E-mail
          </label>
          <input
            id="email"
            name="email"
            type="email"
            required
            disabled={status === "loading"}
            placeholder="din@email.dk"
            className="h-12 w-full border-b border-navy/15 bg-transparent px-1 text-navy outline-none transition-all duration-200 placeholder:text-navy/30 focus:border-coral disabled:opacity-60"
          />
        </div>
        <div className="space-y-2">
          <label htmlFor="message" className="text-sm font-medium text-navy/80">
            Besked
          </label>
          <textarea
            id="message"
            name="message"
            rows={5}
            required
            minLength={10}
            disabled={status === "loading"}
            defaultValue={
              foredrag
                ? `Vi er interesserede i foredraget “${foredrag.title}”.\n\n`
                : undefined
            }
            placeholder="Fortæl os kort, hvad I er nysgerrige på..."
            className="w-full border-b border-navy/15 bg-transparent px-1 py-3 text-navy outline-none transition-all duration-200 placeholder:text-navy/30 focus:border-coral disabled:opacity-60"
          />
        </div>
        <PrimaryButton
          type="submit"
          className="mt-4"
          disabled={status === "loading"}
        >
          {status === "loading" ? "Sender..." : "Send forespørgsel"}
        </PrimaryButton>
        {status === "success" ? (
          <p className="text-sm text-coral" role="status">
            Tak for din besked. Vi vender tilbage hurtigst muligt.
          </p>
        ) : null}
        {status === "error" ? (
          <p className="text-sm text-coral-dark" role="alert">
            {errorMessage}
          </p>
        ) : null}
        <p
          className={cn(
            "text-sm text-navy/50",
            (status === "success" || status === "error") && "hidden",
          )}
        >
          Vi svarer normalt inden for et par hverdage.
        </p>
      </form>
    </div>
  );
}
