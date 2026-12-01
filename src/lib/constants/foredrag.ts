/**
 * Karmanaut's talks. Each entry becomes its own page at /foredrag/<slug>.
 *
 * Talks marked `draft: true` show while developing locally but are left out
 * of the live site, so placeholder talks can never go live by accident.
 */

export type ForedragPhoto = {
  src: string;
  alt: string;
  width: number;
  height: number;
  /** CSS object-position, so crops keep the people in frame. */
  position?: string;
};

/** Web-sized photos from Karmanaut sessions (originals: public/foto/original). */
export const foredragPhotos = {
  scene: {
    src: "/foto/foredrag/mikael-charlotte-scene.jpg",
    alt: "Mikael og Charlotte holder foredrag foran en storskærm",
    width: 2400,
    height: 1486,
    position: "50% 40%",
  },
  aalborg: {
    src: "/foto/foredrag/mikael-aalborg-er-scenen.jpg",
    alt: "Mikael fortæller foran skærmen med teksten “Aalborg er scenen”",
    width: 2400,
    height: 1600,
    position: "35% 40%",
  },
  portraet: {
    src: "/foto/foredrag/mikael-portraet.jpg",
    alt: "Mikael Espensen på scenen",
    width: 2400,
    height: 1582,
    position: "52% 30%",
  },
  charlotte: {
    src: "/foto/foredrag/charlotte-praesenterer.jpg",
    alt: "Charlotte Espensen præsenterer for salen",
    width: 2400,
    height: 1600,
    position: "60% 45%",
  },
  sal: {
    src: "/foto/foredrag/mikael-fuld-sal.jpg",
    alt: "Mikael taler til en fuld sal",
    width: 2400,
    height: 1600,
    position: "18% 50%",
  },
  workshop: {
    src: "/foto/foredrag/mikael-workshop.jpg",
    alt: "Mikael ved bordet under en workshop",
    width: 2400,
    height: 1601,
    position: "42% 35%",
  },
  charlotteWorkshop: {
    src: "/foto/foredrag/charlotte-workshop.jpg",
    alt: "Charlotte i snak med deltagerne under en workshop",
    width: 2400,
    height: 1600,
    position: "58% 35%",
  },
  kaya: {
    src: "/foto/foredrag/mikael-charlotte-kaya.jpg",
    alt: "Mikael, Charlotte og datteren Kaya i grønt LykkeLiga-tøj",
    width: 2400,
    height: 1800,
    position: "50% 35%",
  },
  aiMusik: {
    src: "/foto/foredrag/charlotte-ai-musik.jpg",
    alt: "Charlotte ved en musik-workshop med LykkeLiga-spillere",
    width: 1600,
    height: 1066,
    position: "70% 35%",
  },
} satisfies Record<string, ForedragPhoto>;

export type Foredrag = {
  slug: string;
  /** Placeholder talk: visible locally, hidden on the live site. */
  draft?: boolean;
  /**
   * "overlay" (default): title on top of a full-width photo.
   * "split": title beside the photo — for close-ups where text would hide faces.
   */
  heroLayout?: "overlay" | "split";
  /** Main photo: page hero, overview card and link previews. */
  photo: ForedragPhoto;
  /** Extra photos shown through the talk's page. */
  gallery: readonly ForedragPhoto[];
  title: string;
  /** One line under the title — the hook. */
  tagline: string;
  /** Short text for the overview card and link previews. */
  summary: string;
  /** Longer text on the talk's own page: one string per paragraph, or a subheading. */
  body: readonly (string | { heading: string })[];
  /** Who the talk is for. */
  audience: readonly string[];
  /** E.g. "45–60 min." */
  duration: string;
  /** E.g. "Foredrag med indlagt øvelse" */
  format: string;
  /** E.g. "20–300" */
  participants: string;
  speakers: string;
  /** What the audience leaves with. */
  takeaways: readonly string[];
  /** How the talk runs, step by step. */
  outline: readonly { title: string; text?: string }[];
};

const allForedrag: readonly Foredrag[] = [
  {
    slug: "vi-vil-sgu-vaere-lykkelige",
    heroLayout: "split",
    photo: foredragPhotos.kaya,
    gallery: [foredragPhotos.charlotte, foredragPhotos.scene, foredragPhotos.portraet],
    title: "Vi VIL sgu være lykkelige",
    tagline: "Om jagten på lykken trods modgang i livet.",
    summary:
      "“Jeres datter har Downs syndrom.” Ordene fra en læge på børneafdelingen ændrede med ét livet for Mikael og Charlotte. Men det indledte også en insisterende jagt på at finde en helt ny vej i livet — en helt anden form for lykke.",
    body: [
      "Det er november 2007, og Charlotte har dage forinden født parrets første barn — Kaya. Nu sidder de nye forældre sammen på en slidt sofa på Sygehus Nord i Aalborg. Den unge læge giver dem en besked, der for en stund slår dem helt ud af kurs. Kaya har Downs syndrom.",
      "En ældre sygeplejerske, en præst og en kærlig familie hjælper Charlotte, Mikael og Kaya på ret køl igen. Og midt i sorgen kigger parret på hinanden og lover: “Vi vil sgu være lykkelige!”",
      "Oplev et ærligt og humoristisk foredrag, der går helt tæt på. Følg Kayas opvækst sideløbende med forældrenes jagt på en lykke, der ser helt anderledes ud, end de troede. Jagten bringer den lille familie ud i verden på utallige rejser, gennem kommunens regelregime, og er undervejs benzin til skabelsen af succesen LykkeLiga.",
    ],
    audience: ["Kirker", "Netværksgrupper", "Aftenskoler", "Skoler", "Foreninger"],
    duration: "45–90 min.",
    format: "Foredrag med masser af billeder og video",
    participants: "20–300",
    speakers: "Mikael, Charlotte eller begge",
    // FORSLAG — not from Mikael & Charlotte yet; confirm or rewrite.
    takeaways: [
      "En ærlig og humoristisk fortælling, der går helt tæt på",
      "Et nyt blik på modgang — og på hvad lykke egentlig kan være",
      "Historien om, hvordan jagten på lykke blev til LykkeLiga",
    ],
    // FORSLAG — not from Mikael & Charlotte yet; confirm or rewrite.
    outline: [
      { title: "November 2007", text: "Beskeden på Sygehus Nord, der ændrede alt." },
      { title: "Løftet", text: "Midt i sorgen: “Vi vil sgu være lykkelige!”" },
      { title: "Kayas opvækst", text: "Rejser ud i verden, kommunens regelregime og hverdagens sejre." },
      { title: "LykkeLiga", text: "Hvordan jagten på lykke blev til Danmarks Lykkeligste Håndboldliga." },
    ],
  },
  {
    slug: "ai-i-virkeligheden",
    photo: foredragPhotos.aiMusik,
    gallery: [foredragPhotos.aalborg, foredragPhotos.workshop, foredragPhotos.portraet],
    title: "AI i virkeligheden",
    tagline: "3 cases om at skabe ægte resultater for mennesker ved brug af AI.",
    summary:
      "Når alle kan alting med AI — hvad kan vi så i det hele taget? Hør om 3 konkrete use-cases, der har brugt AI kreativt til at vække ægte følelser i ægte mennesker.",
    body: [
      "AI er overalt. Rædselsfulde generiske invitationer til konferencer og fødselsdage. Polerede portrætfotos, som “man faktisk slet ikke kan se er AI…” Men går man dybere end hurtige prompts og sjove funktioner, kan resultaterne skabe ægte følelser.",
      "Tag bl.a. med rundt i landet til 5 LykkeLiga-hold, og oplev hvordan børn og unge med kognitive funktionsnedsættelser blev sat i førersædet i produktionen af musik. Se hvordan workshops med grin, indlevelse og drømme blev til spillernes helt egne sange og musikvideoer.",
      "Oplev processen, der skulle finde ind til sjælen af Aalborg Karneval. Hør hvordan mere end 700 mennesker blev inddraget i at beskrive, hvad der findes inde i kernen af et af Danmarks største endagsevents. Lær hvordan AI analyserede den store mængde data og visualiserede dét, der skulle blive til kernefortællingen om Karneval.",
      "Og tag så med ind i maskinrummet, når helt almindelige mennesker bygger systemer. Ved brug af helt almindelig ChatGPT byggede vi et komplet system til afvikling af et håndboldstævne med 950 deltagere, der alle havde deres helt egne behov.",
    ],
    audience: ["Virksomheder", "Aftenskoler", "Netværksgrupper"],
    duration: "60–90 min.",
    format: "Foredrag med cases",
    participants: "20–300",
    speakers: "Mikael Espensen",
    takeaways: [
      "Konkrete eksempler på brug af AI",
      "Inspiration til at bearbejde resultaterne",
      "Indsigt i samspillet mellem din kreativitet og maskinen",
    ],
    // FORSLAG — not from Mikael & Charlotte yet; confirm or rewrite.
    outline: [
      { title: "AI er overalt", text: "Hvad kan vi, når alle kan alting med AI?" },
      { title: "LykkeLigas egne sange", text: "Når spillerne selv sidder i førersædet i musikproduktionen." },
      { title: "Sjælen i Karneval", text: "700 stemmer, AI-analyse og en ny kernefortælling." },
      { title: "Maskinrummet", text: "Et helt stævnesystem til 950 deltagere — bygget med ChatGPT." },
    ],
  },
  {
    slug: "storhedsvanvid-som-strategi",
    photo: foredragPhotos.sal,
    gallery: [foredragPhotos.portraet, foredragPhotos.aalborg, foredragPhotos.scene],
    title: "Storhedsvanvid som strategi",
    tagline: "Om at tænke større, end man er – og blive større, end man troede muligt.",
    summary:
      "Et erhvervsorienteret foredrag om at bruge tilsyneladende urealistiske ambitioner som strategisk drivkraft. Om at tage en position, før omverdenen tildeler én den, og om hvordan kommunikation kan skabe virkelighed.",
    body: [
      "Foredraget tager afsæt i vores egen historie fra Weltklasse og LykkeLiga, men kommer også med eksempler fra andre virksomheder og organisationer, hvor storhedsvanviddet blev motor for succes.",
      "For hvad nu, hvis det ikke er så tosset at sigte efter noget, der umiddelbart virker helt uopnåeligt? Hvad nu, hvis det at turde tænke stort faktisk er første skridt på vejen til at blive stor?",
      { heading: "Jante-hvad?" },
      "Hvad sker der, når man giver sig selv lov til at tro på det, der nærmest lyder umuligt? Når man flyver derop, hvor Janteloven ikke længere kan nå én? Når man tror så meget på en idé, at man bare MÅ følge den?",
      "Med dette foredrag åbner vi døren til en verden af ukuelig selvtillid, skæve ambitioner og en nærmest urimelig tro på, at det nok skal lykkes. Vi fortæller om, hvordan man kan gå fra en idé, som andre måske trækker lidt på smilebåndet over – til noget, der pludselig står lysende klart for alle.",
      "Vi fortæller om modet til at tage plads, om at turde melde ambitionerne ud, før man nødvendigvis har alle svarene, og om den særlige kraft, der opstår, når man får andre til at tro på det samme som én selv.",
      "Naivt? Måske. Dumdristigt? Måske også. Men vores eksempler er ikke til at tage fejl af: Den store succes er altid kommet, når vi har turdet at kaste os ud på dybt vand og tro på lortet.",
    ],
    audience: [
      "Virksomhedsledere",
      "Iværksættere",
      "Bestyrelser",
      "Erhvervsnetværk",
      "Marketingfolk",
      "Lederkonferencer",
    ],
    duration: "60 min.",
    format: "Foredrag med spørgsmål",
    participants: "20–100",
    speakers: "Mikael Espensen",
    takeaways: [
      "Konkrete eksempler på, hvordan man kan skabe noget stort ud af ingenting",
      "Et lille kærligt skub til at give idéerne vinger. Også dem, der lyder lidt for vilde",
      "Et energi-boost, der hjælper til at bekæmpe plejer og “det-kan-man-da-ikke”",
    ],
    outline: [
      { title: "Præsentation" },
      { title: "Cases fra virkeligheden" },
      { title: "Konkrete værktøjer til at gøre storhedsvanvid til en strategi" },
      { title: "Spørgsmål" },
    ],
  },
  {
    slug: "karma-kommer-tilbage",
    draft: true,
    photo: foredragPhotos.scene,
    gallery: [foredragPhotos.charlotte, foredragPhotos.sal, foredragPhotos.portraet],
    title: "Karma kommer tilbage",
    tagline: "Historien om Danmarks Lykkeligste Håndboldliga — og hvad den kan lære jer.",
    summary:
      "Et personligt og energisk foredrag om at gøre gode ting med gode mennesker. Med LykkeLiga som eksempel viser vi, hvordan god karma skaber begejstring, sammenhold og resultater.",
    body: [
      "Hvad sker der, når man bygger noget op med hjertet først? Karmanauterne Mikael & Charlotte Espensen er nogle af hovedkræfterne bag LykkeLiga — Danmarks Lykkeligste Håndboldliga — og har på egen krop mærket, hvordan karma kommer tilbage.",
      "I foredraget fortæller vi historien bag LykkeLiga: de modige beslutninger, de små gode handlinger og de mange mennesker, der gjorde idéen til en bevægelse. Undervejs oversætter vi erfaringerne til jeres hverdag, så salen går derfra med lyst til at gøre noget godt — og konkrete bud på hvordan.",
    ],
    audience: ["Virksomheder", "Konferencer", "Netværk", "Kommuner"],
    duration: "45–60 min.",
    format: "Foredrag med billeder, film og spørgsmål",
    participants: "20–500",
    speakers: "Mikael & Charlotte Espensen",
    takeaways: [
      "Et nyt blik på, hvad god karma betyder for kultur og omdømme",
      "Konkrete historier og greb fra opbygningen af LykkeLiga",
      "Energi og lyst til at gøre gode ting sammen",
    ],
    outline: [
      { title: "Opstart", text: "Hvad er karma — og hvorfor er det ikke bare en god følelse?" },
      { title: "Historien om LykkeLiga", text: "Fra løs idé til Danmarks lykkeligste håndboldliga." },
      { title: "Fra salen til hverdagen", text: "Tre greb, I kan bruge allerede i morgen." },
      { title: "Spørgsmål", text: "Tid til at spørge løs." },
    ],
  },
  {
    slug: "alle-med-paa-holdet",
    draft: true,
    photo: foredragPhotos.sal,
    gallery: [foredragPhotos.charlotteWorkshop, foredragPhotos.workshop, foredragPhotos.charlotte],
    title: "Alle med på holdet",
    tagline: "Om fællesskab, der ikke kan købes — men kan bygges.",
    summary:
      "Et foredrag om kultur og sammenhold på arbejdspladsen. Hvordan skaber I et fællesskab, hvor folk føler, at de hører til — og hvor ingen står på sidelinjen?",
    body: [
      "Fra vores arbejde med LykkeLiga har vi lært, at fællesskab og teamfølelse er decideret livsdefinerende. Det gælder også på arbejdspladsen: Når folk føler sig set og anerkendt, vokser både trivsel og resultater.",
      "Foredraget giver et ærligt og underholdende blik på, hvad der skaber — og ødelægger — et godt fællesskab. Vi deler historier, stiller de svære spørgsmål og giver jer værktøjer til at bygge et “vi”, som holder i hverdagen.",
    ],
    audience: ["Ledelsesteams", "HR og People", "Personalemøder", "Temadage"],
    duration: "60 min.",
    format: "Foredrag med indlagt øvelse",
    participants: "10–200",
    speakers: "Mikael & Charlotte Espensen",
    takeaways: [
      "Forståelse for, hvad der får mennesker til at føle, at de hører til",
      "Enkle værktøjer til onboarding, samarbejde og trivsel",
      "En fælles snak om jeres eget “vi”",
    ],
    outline: [
      { title: "Hvad er et fællesskab?", text: "Om at høre til, blive set og blive inviteret ind." },
      { title: "Historier fra banen", text: "Det LykkeLiga lærte os om holdfølelse." },
      { title: "Øvelse", text: "En kort, sjov øvelse, der sætter gang i snakken." },
      { title: "Værktøjskassen", text: "Konkrete greb, I kan tage med hjem." },
    ],
  },
  {
    slug: "ideer-der-faar-vinger",
    draft: true,
    photo: foredragPhotos.aalborg,
    gallery: [foredragPhotos.portraet, foredragPhotos.workshop, foredragPhotos.scene],
    title: "Idéer der får vinger",
    tagline: "Når idéerne er gået på autopilot — og hvordan I får dem i luften igen.",
    summary:
      "Et inspirerende foredrag om kreativitet og konceptudvikling. Med 20 års erfaring fra reklamebranchen viser vi, hvordan man finder den idé, der får folk til at stoppe op, smile eller handle.",
    body: [
      "Det er ingen kunst at få en idé — eller mange. Det svære er at finde den, der rammer. Og det er sjældent den første.",
      "Med eksempler fra 20 år i reklamebranchen og projekter som Naturmødet, LykkeLiga og Aalborgs Plus Busser giver foredraget et indblik i, hvordan stærke koncepter bliver til — og hvordan I selv kan skabe rum for flere modige idéer.",
    ],
    audience: ["Marketing og kommunikation", "Projektteams", "Konferencer"],
    duration: "45 min.",
    format: "Foredrag med eksempler og cases",
    participants: "10–300",
    speakers: "Mikael Espensen",
    takeaways: [
      "Indblik i, hvordan stærke koncepter bliver til",
      "Metoder til at komme videre end den første idé",
      "Inspiration fra konkrete danske projekter",
    ],
    outline: [
      { title: "Autopiloten", text: "Hvorfor gode idéer så ofte går i stå." },
      { title: "Cases", text: "Bag om udvalgte projekter fra 20 år i branchen." },
      { title: "Sådan gør I", text: "Greb til jeres næste brainstorm." },
    ],
  },
];

/** The talks to show: drafts only appear while developing locally. */
export const foredrag: readonly Foredrag[] = allForedrag.filter(
  (talk) => !talk.draft || process.env.NODE_ENV !== "production",
);

export function getForedragBySlug(slug: string) {
  return foredrag.find((talk) => talk.slug === slug);
}

export function getForedragHref(slug: string) {
  return `/foredrag/${slug}`;
}

/** Contact page with the booking form already filled in for this talk. */
export function getForedragBookingHref(slug: string) {
  return `/kontakt?foredrag=${encodeURIComponent(slug)}#forespoergsel`;
}
