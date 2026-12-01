"use client";

import { useEffect, useId, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { X } from "lucide-react";

import { ForedragSelect } from "@/components/foredrag/foredrag-select";
import { AccentButton, PrimaryButton } from "@/components/ui/button";
import { foredrag } from "@/lib/constants/foredrag";
import { siteConfig } from "@/lib/constants/site";

type BookingModalProps = {
  open: boolean;
  /** The talk to preselect, if the visitor came from one. */
  initialSlug?: string;
  onClose: () => void;
};

type FormStatus = "idle" | "loading" | "success" | "error";

const inputClasses =
  "h-11 w-full rounded-[10px] border border-navy/15 bg-white/70 px-3 text-navy outline-none transition-colors placeholder:text-navy/35 focus:border-coral disabled:opacity-60";

const labelClasses = "text-sm font-medium text-navy/80";

export function BookingModal({ open, initialSlug, onClose }: BookingModalProps) {
  const [status, setStatus] = useState<FormStatus>("idle");
  const [errorMessage, setErrorMessage] = useState("");
  const [slug, setSlug] = useState(initialSlug ?? "");
  const id = useId();

  const selectedTalk = foredrag.find((talk) => talk.slug === slug);

  useEffect(() => {
    if (!open) return;

    const previous = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    function handleKeyDown(event: KeyboardEvent) {
      // An open dropdown inside the window handles Escape itself and marks
      // the event as handled; only close the window for a "free" Escape.
      if (event.key === "Escape" && !event.defaultPrevented) onClose();
    }

    document.addEventListener("keydown", handleKeyDown);
    return () => {
      document.body.style.overflow = previous;
      document.removeEventListener("keydown", handleKeyDown);
    };
  }, [open, onClose]);

  async function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setStatus("loading");
    setErrorMessage("");

    const formData = new FormData(event.currentTarget);

    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          source: "booking",
          foredrag: formData.get("foredrag"),
          name: formData.get("name"),
          organization: formData.get("organization"),
          email: formData.get("email"),
          phone: formData.get("phone"),
          date: formData.get("date"),
          participants: formData.get("participants"),
          message: formData.get("message"),
          website: formData.get("website"),
        }),
      });

      const data = (await response.json()) as { error?: string };

      if (!response.ok) {
        throw new Error(data.error ?? "Kunne ikke sende forespørgslen.");
      }

      setStatus("success");
    } catch (error) {
      setStatus("error");
      setErrorMessage(
        error instanceof Error
          ? error.message
          : "Kunne ikke sende forespørgslen. Prøv igen senere.",
      );
    }
  }

  const disabled = status === "loading";

  return (
    <AnimatePresence>
      {open ? (
        <div className="fixed inset-0 z-[100] flex items-end justify-center p-0 sm:items-center sm:p-6">
          <motion.button
            type="button"
            aria-label="Luk booking"
            tabIndex={-1}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="absolute inset-0 cursor-default bg-navy/50 backdrop-blur-sm"
          />

          <motion.div
            role="dialog"
            aria-modal="true"
            aria-labelledby={`${id}-title`}
            initial={{ opacity: 0, y: 32 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 24 }}
            transition={{ duration: 0.3, ease: "easeOut" }}
            className="relative z-10 flex max-h-[92vh] w-full flex-col overflow-hidden rounded-t-[20px] bg-cream shadow-[0_24px_80px_rgb(26_50_63_/_22%)] sm:max-w-xl sm:rounded-[20px]"
          >
            <div className="flex shrink-0 items-start justify-between gap-4 bg-navy px-6 py-5 text-cream">
              <div className="min-w-0">
                <p className="text-xs font-semibold uppercase tracking-[0.22em] text-coral-light">
                  Få en pris
                </p>
                <h2
                  id={`${id}-title`}
                  className="mt-1 font-display text-[32px] leading-none tracking-wide"
                >
                  {selectedTalk ? selectedTalk.title : "Hvilket foredrag?"}
                </h2>
                <p className="mt-2 text-sm text-cream/75">
                  Uforpligtende: I får en pris, før noget er aftalt.
                </p>
              </div>
              <button
                type="button"
                onClick={onClose}
                aria-label="Luk"
                className="inline-flex size-10 shrink-0 items-center justify-center rounded-full bg-cream/15 text-cream transition-colors hover:bg-cream/25"
              >
                <X className="size-5" aria-hidden="true" />
              </button>
            </div>

            <div className="overflow-y-auto px-6 py-6">
              {status === "success" ? (
                <div className="py-6 text-center">
                  <p className="font-display text-3xl text-navy">Tak for jeres forespørgsel</p>
                  <p className="mx-auto mt-4 max-w-sm text-base leading-relaxed text-navy/75">
                    Vi vender tilbage inden for et par hverdage med et bud på dato
                    og pris. Har I travlt, så ring på {siteConfig.phone}.
                  </p>
                  <AccentButton type="button" className="mt-8 h-12 px-6" onClick={onClose}>
                    Luk
                  </AccentButton>
                </div>
              ) : (
                <form className="relative flex flex-col gap-5" onSubmit={handleSubmit}>
                  {/* Spam trap: hidden from people, filled in by bots. */}
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute left-[-9999px] h-0 w-0 overflow-hidden opacity-0"
                  >
                    <label htmlFor={`${id}-website`}>Website</label>
                    <input
                      id={`${id}-website`}
                      name="website"
                      type="text"
                      tabIndex={-1}
                      autoComplete="off"
                      defaultValue=""
                    />
                  </div>

                  <div className="flex flex-col gap-2">
                    <span id={`${id}-foredrag-label`} className={labelClasses}>
                      Foredrag
                    </span>
                    <ForedragSelect
                      name="foredrag"
                      labelId={`${id}-foredrag-label`}
                      value={slug}
                      onChange={setSlug}
                      disabled={disabled}
                      options={[
                        ...foredrag.map((talk) => ({
                          value: talk.slug,
                          label: talk.title,
                          hint: `${talk.duration} · ${talk.speakers}`,
                        })),
                        { value: "", label: "Ved ikke endnu", hint: "Giv os et forslag" },
                      ]}
                    />
                  </div>

                  <div className="grid gap-5 sm:grid-cols-2">
                    <div className="flex flex-col gap-2">
                      <label htmlFor={`${id}-name`} className={labelClasses}>
                        Navn
                      </label>
                      <input
                        id={`${id}-name`}
                        name="name"
                        type="text"
                        required
                        autoComplete="name"
                        disabled={disabled}
                        className={inputClasses}
                      />
                    </div>
                    <div className="flex flex-col gap-2">
                      <label htmlFor={`${id}-organization`} className={labelClasses}>
                        Organisation <span className="text-navy/45">(valgfri)</span>
                      </label>
                      <input
                        id={`${id}-organization`}
                        name="organization"
                        type="text"
                        autoComplete="organization"
                        disabled={disabled}
                        className={inputClasses}
                      />
                    </div>
                    <div className="flex flex-col gap-2">
                      <label htmlFor={`${id}-email`} className={labelClasses}>
                        E-mail
                      </label>
                      <input
                        id={`${id}-email`}
                        name="email"
                        type="email"
                        required
                        autoComplete="email"
                        disabled={disabled}
                        className={inputClasses}
                      />
                    </div>
                    <div className="flex flex-col gap-2">
                      <label htmlFor={`${id}-phone`} className={labelClasses}>
                        Telefon <span className="text-navy/45">(valgfri)</span>
                      </label>
                      <input
                        id={`${id}-phone`}
                        name="phone"
                        type="tel"
                        autoComplete="tel"
                        disabled={disabled}
                        className={inputClasses}
                      />
                    </div>
                    <div className="flex flex-col gap-2">
                      <label htmlFor={`${id}-date`} className={labelClasses}>
                        Ønsket dato <span className="text-navy/45">(valgfri)</span>
                      </label>
                      <input
                        id={`${id}-date`}
                        name="date"
                        type="text"
                        placeholder="fx 14. marts eller uge 12"
                        disabled={disabled}
                        className={inputClasses}
                      />
                    </div>
                    <div className="flex flex-col gap-2">
                      <label htmlFor={`${id}-participants`} className={labelClasses}>
                        Antal deltagere <span className="text-navy/45">(valgfri)</span>
                      </label>
                      <input
                        id={`${id}-participants`}
                        name="participants"
                        type="text"
                        inputMode="numeric"
                        placeholder="fx 80"
                        disabled={disabled}
                        className={inputClasses}
                      />
                    </div>
                  </div>

                  <div className="flex flex-col gap-2">
                    <label htmlFor={`${id}-message`} className={labelClasses}>
                      Besked <span className="text-navy/45">(valgfri)</span>
                    </label>
                    <textarea
                      id={`${id}-message`}
                      name="message"
                      rows={3}
                      disabled={disabled}
                      placeholder="Fortæl gerne om arrangementet, sted og publikum"
                      className="w-full rounded-[10px] border border-navy/15 bg-white/70 px-3 py-2.5 text-navy outline-none transition-colors placeholder:text-navy/35 focus:border-coral disabled:opacity-60"
                    />
                  </div>

                  {status === "error" ? (
                    <p className="text-sm text-coral-dark" role="alert">
                      {errorMessage}
                    </p>
                  ) : null}

                  <div className="flex flex-col gap-3 pt-1 sm:flex-row sm:items-center sm:justify-between">
                    <PrimaryButton
                      type="submit"
                      className="h-12 shrink-0 whitespace-nowrap px-6 text-[15px]"
                      disabled={disabled}
                    >
                      {disabled ? "Sender..." : "Send forespørgsel"}
                    </PrimaryButton>
                    <p className="text-sm text-navy/60">
                      Vi sender en pris inden for et par hverdage.
                    </p>
                  </div>
                </form>
              )}
            </div>
          </motion.div>
        </div>
      ) : null}
    </AnimatePresence>
  );
}
