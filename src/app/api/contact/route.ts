import { Resend } from "resend";
import { NextResponse } from "next/server";

import { getForedragBySlug, getForedragHref } from "@/lib/constants/foredrag";
import { siteConfig } from "@/lib/constants/site";

type ContactPayload = {
  name?: unknown;
  organization?: unknown;
  email?: unknown;
  message?: unknown;
  website?: unknown;
  source?: unknown;
  /** Booking window: the chosen talk's slug, plus optional details. */
  foredrag?: unknown;
  phone?: unknown;
  date?: unknown;
  participants?: unknown;
};

/** A trimmed string of at most `max` characters, or "" for anything else. */
function field(value: unknown, max = 200) {
  return typeof value === "string" ? value.trim().slice(0, max) : "";
}

/** For the subject line: no line breaks. */
function oneLine(value: string) {
  return value.replace(/\s+/g, " ");
}

function isValidEmail(email: string) {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
}

export async function POST(request: Request) {
  const apiKey = process.env.RESEND_API_KEY?.trim();
  const fromEmail = process.env.RESEND_FROM_EMAIL?.trim();
  const toEmail = process.env.CONTACT_TO_EMAIL?.trim();

  if (!apiKey || !fromEmail || !toEmail) {
    console.error("Missing Resend configuration", {
      hasApiKey: Boolean(apiKey),
      hasFromEmail: Boolean(fromEmail),
      hasToEmail: Boolean(toEmail),
    });
    return NextResponse.json(
      { error: "E-mail er ikke konfigureret endnu." },
      { status: 500 },
    );
  }

  if (!isValidEmail(toEmail)) {
    console.error("Invalid CONTACT_TO_EMAIL", { toEmail });
    return NextResponse.json(
      { error: "E-mail er ikke konfigureret endnu." },
      { status: 500 },
    );
  }

  let body: ContactPayload;

  try {
    body = (await request.json()) as ContactPayload;
  } catch {
    return NextResponse.json({ error: "Ugyldig forespørgsel." }, { status: 400 });
  }

  const name = field(body.name);
  const organization = field(body.organization);
  const email = field(body.email);
  const message = field(body.message, 5000);
  const website = field(body.website);
  const source = field(body.source, 100) || "kontakt";
  const phone = field(body.phone, 40);
  const date = field(body.date, 100);
  const participants = field(body.participants, 40);
  const isBooking = source === "booking";

  if (website) {
    return NextResponse.json({ success: true });
  }

  if (!name) {
    return NextResponse.json({ error: "Navn er påkrævet." }, { status: 400 });
  }

  if (!email || !isValidEmail(email)) {
    return NextResponse.json(
      { error: "En gyldig e-mail er påkrævet." },
      { status: 400 },
    );
  }

  // The booking window has its own fields, so a message is optional there.
  if (!isBooking && (!message || message.length < 10)) {
    return NextResponse.json(
      { error: "Beskeden skal være mindst 10 tegn." },
      { status: 400 },
    );
  }

  // Look the talk up here rather than trusting a title sent by the browser.
  const talkSlug = isBooking
    ? field(body.foredrag, 100)
    : source.startsWith("foredrag:")
      ? source.slice("foredrag:".length)
      : "";
  const talk = talkSlug ? getForedragBySlug(talkSlug) : undefined;
  const subjectTag = talk
    ? `Booking: ${talk.title}`
    : isBooking
      ? "Booking: foredrag ikke valgt"
      : source;

  const details = [
    phone ? ["Telefon", phone] : null,
    date ? ["Ønsket dato", date] : null,
    participants ? ["Antal deltagere", participants] : null,
  ].filter((row): row is string[] => row !== null);

  const resend = new Resend(apiKey);

  const { error } = await resend.emails.send({
    from: fromEmail,
    to: [toEmail],
    replyTo: email,
    subject: oneLine(
      `[${subjectTag}] Ny forespørgsel fra ${name}${organization ? ` (${organization})` : ""}`,
    ),
    text: [
      `Kilde: ${source}`,
      talk ? `Foredrag: ${talk.title} (${siteConfig.url}${getForedragHref(talk.slug)})` : null,
      `Navn: ${name}`,
      organization ? `Kommer fra: ${organization}` : null,
      `E-mail: ${email}`,
      ...details.map(([label, value]) => `${label}: ${value}`),
      "",
      "Besked:",
      message || "(ingen besked)",
    ]
      .filter(Boolean)
      .join("\n"),
    html: `
      <p><strong>Kilde:</strong> ${escapeHtml(source)}</p>
      ${talk ? `<p><strong>Foredrag:</strong> <a href="${siteConfig.url}${getForedragHref(talk.slug)}">${escapeHtml(talk.title)}</a></p>` : ""}
      <p><strong>Navn:</strong> ${escapeHtml(name)}</p>
      ${organization ? `<p><strong>Kommer fra:</strong> ${escapeHtml(organization)}</p>` : ""}
      <p><strong>E-mail:</strong> <a href="mailto:${escapeHtml(email)}">${escapeHtml(email)}</a></p>
      ${details.map(([label, value]) => `<p><strong>${label}:</strong> ${escapeHtml(value)}</p>`).join("")}
      <p><strong>Besked:</strong></p>
      <p>${message ? escapeHtml(message).replace(/\n/g, "<br />") : "<em>(ingen besked)</em>"}</p>
    `,
  });

  if (error) {
    console.error("Resend error:", error);
    return NextResponse.json(
      { error: "Kunne ikke sende beskeden. Prøv igen senere." },
      { status: 500 },
    );
  }

  return NextResponse.json({ success: true });
}

function escapeHtml(value: string) {
  return value
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;")
    .replaceAll("'", "&#39;");
}
