import { foredragPhotos, type ForedragPhoto } from "@/lib/constants/foredrag";
import { siteConfig } from "@/lib/constants/site";

/**
 * The five "Karma er…" products. Each becomes a page at /karma/<slug>.
 *
 * Page layout, top to bottom: hero (title, lead, photo) → optional
 * "Vi kan fx hjælpe med" band → `contentTitle` as a big line beside `body`
 * → optional track record → optional statement → closing navy section
 * (`spotlight`, or a plain "Skal vi tage en snak?") → the other products.
 */
export type KarmaPillar = {
  slug: string;
  title: string;
  icon: string;
  /** One line under the title in the menu. */
  navDescription: string;
  /** Overview pages, front page and link previews. */
  description: string;
  /** Hero text on the product's own page. Default: `description`. */
  lead?: string;
  /** Hero photo. */
  photo: ForedragPhoto;
  /** Photo beside the closing navy section. */
  sidePhoto: ForedragPhoto;
  helpWith?: readonly string[];
  /** Shown big, beside `body`. */
  contentTitle: string;
  body: readonly string[];
  track?: { title: string; items: readonly string[]; photo: ForedragPhoto };
  statement?: { text: string; aside?: string; paragraphs?: readonly string[] };
  /** Replaces the plain closing section with content of its own. */
  spotlight?: {
    eyebrow?: string;
    title: string;
    paragraphs: readonly string[];
    closing?: string;
    cta: string;
  };
};

const casePhoto = (
  path: string,
  alt: string,
  width: number,
  height: number,
  position?: string,
): ForedragPhoto => ({ src: `/foto/cases/${path}.jpg`, alt, width, height, position });

export const karmaPillars: readonly KarmaPillar[] = [
  {
    slug: "kommunikation",
    title: "Kommunikation",
    icon: siteConfig.icons.kommunikation,
    navDescription: "Koncepter, tekster og strategier, der hænger sammen.",
    description:
      "Karmanauterne har gennem mange år i reklamebranchen arbejdet sammen med et utal af kommuner, offentlige organisationer, interesseorganisationer og private virksomheder. Omdrejningspunktet har altid været den gode kommunikation. Mellem mennesker. Til kunder. Og mellem organisationer og deres omverden. Når man kender og forstår hinanden, er det nu engang nemmere at handle sammen, arbejde sammen og flytte sig et nyt sted hen.",
    lead: "Omdrejningspunktet har altid været den gode kommunikation. Mellem mennesker. Til kunder. Og mellem organisationer og deres omverden.",
    photo: { ...foredragPhotos.aalborg, position: "60% 50%" },
    sidePhoto: foredragPhotos.workshop,
    helpWith: [
      "Udvikling af kreative koncepter",
      "Tekstforfatning",
      "Kommunikationsstrategier",
      "Medarbejderkommunikation",
    ],
    contentTitle:
      "Når man kender og forstår hinanden, er det nu engang nemmere at handle sammen.",
    body: [
      "Karmanauterne har gennem mange år i reklamebranchen arbejdet sammen med et utal af kommuner, offentlige organisationer, interesseorganisationer og private virksomheder.",
      "Hos Karmanaut hjælper vi med at få mennesker, idéer og budskaber til at hænge sammen. Måske er der brug for at give kommunikationen en rusketur. Måske skal der tænkes helt nyt for at få ambitionerne i mål. Måske skal alle planer og idéer sættes sammen til en ny og målrettet strategi, der kan rykke jer videre.",
    ],
    track: {
      title: "Tidligere har vi bl.a.",
      items: [
        "Lavet en visuel strategi for indretningen af Børneuniverset på Aalborg Universitetshospital",
        "Sendt Råbjerg Mile på vandretur til Rådhuspladsen",
        "Lavet et utal af holdningsbearbejdende kampagner inden for fx rygning og trafiksikkerhed",
        "Støbt de første tanker om Naturmødet – og hentet fondsmidler til at realisere dem",
        "Skabt den brandingplatform, som LykkeLiga står på nu",
      ],
      photo: casePhoto(
        "north-shore/konceptoplaeg",
        "Opslag fra konceptoplægget til De Maritime Huse lagt ud side om side",
        1920,
        1280,
      ),
    },
    statement: {
      text: "Og så er vi 100-meter-mestre i at levere aha-oplevelser, velmente røfler og kreative indspark, der får tingene til at falde på plads.",
      aside: "Eller i hvert fald til at falde lidt anderledes.",
      paragraphs: [
        "Brug os som et friskt pust til fx workshops eller foredrag – eller som en fast løbende makker, der kan styrke jeres profil, organisation og fællesskab.",
      ],
    },
    spotlight: {
      eyebrow: "Sådan starter vi",
      title: "Karma-tjek",
      paragraphs: [
        "Alle virksomheder og organisationer skaber karma. Spørgsmålet er bare hvilken. Hver eneste beslutning, kampagne, medarbejderoplevelse og kundekontakt efterlader et aftryk. Dette aftryk former jeres omdømme, kultur og fremtid. Derfor hjælper vi med at skabe god karma gennem stærk kommunikation, kreative koncepter og positive arbejdsfællesskaber.",
        "Brug os til at kigge jeres interne og eksterne karma efter i sømmene og komme med idéer til, hvordan I fx kan styrke teamet, føre jeres kommunikation mod nye højder eller få en kreativ rusketur.",
      ],
      closing: "God karma starter, når jeres kultur, kommunikation og kreativitet peger i samme retning.",
      cta: "Book et karma-tjek",
    },
  },
  {
    slug: "workshops",
    title: "Workshops",
    icon: siteConfig.icons.workshops,
    photo: foredragPhotos.charlotteWorkshop,
    sidePhoto: foredragPhotos.workshop,
    navDescription: "For hundreder eller få — på slotte eller på gulvet.",
    description:
      "Vi har holdt workshops for flere hundrede mennesker og ganske få. I flotte omgivelser på herregårde og slotte. Og i uventede kreative rum, hvor alle sidder på gulvet. Sammen med jer kan vi sætte retning for jeres kommunikation og give formidlingen en kærlig rusketur. Vi kan også sætte fokus på jeres trivsel og skabe fornyet begejstring for alt det gode, I kan sammen.",
    contentTitle: "På rette kurs?",
    body: [
      "Endnu en PowerPoint. Endnu et nyt fint konferencelokale. Ledere der fører alle trygt igennem dagen. Og med en smuk pindemads-buffet som et perfekt punktum.",
      "Men nogle gange er der måske brug for at tænke i nye baner for at komme et nyt sted hen som virksomhed og team. For de bedste samtaler opstår sjældent, fordi rummet er rigtigt. De opstår, når mennesker føler sig trygge til at tænke højt.",
      "Hos Karmanaut skaber vi workshops, der får ideer til at vokse, mennesker til at lytte og teams til at finde hinanden igen. Måske kræver det en ny retning. Andre gange skal I genopdage den, I allerede har.",
      "Ikke to workshops er ens. Vi sætter en ramme, der passer til jeres udfordring og dem, I er. Uanset om det handler om at styrke samarbejdet, udvikle en ny vision, skabe en målrettet kommunikationsindsats eller noget helt fjerde.",
    ],
  },
  {
    slug: "projektudvikling",
    title: "Projektudvikling",
    icon: siteConfig.icons.projektudvikling,
    photo: casePhoto(
      "north-shore/faellesbillede-ved-surfcafeen",
      "Hundredvis af mennesker med armene i vejret foran North Shore Surfs café i klitterne",
      2048,
      932,
      "50% 40%",
    ),
    sidePhoto: casePhoto(
      "north-shore/konceptoplaeg",
      "Opslag fra konceptoplægget til De Maritime Huse lagt ud side om side",
      1920,
      1280,
    ),
    navDescription: "Fra løs idé til takeoff, inkl. fundraising.",
    description:
      "Du har den løse idé, men mangler hjælp og sparring til at gøre projektet til virkelighed. Vi hjælper med både at udvikle koncept, sætte ord og billeder på og kan endda rådgive og assistere i fundraising. Vi har siddet med ved fødslen på masser af spændende projekter, fra Naturmødet i Hirtshals, til LykkeLiga og Aalborgs Plus Busser.",
    contentTitle: "Er jeres projekt klar til takeoff?",
    body: [
      "Uanset om jeres projekt kun er på tegnebrættet - eller om I er næste klar til at sætte det i søen, kan I bruge os som jeres forlængede arm. Måske har I brug for ekstra ideer til at få jeres projekt helt i mål? Måske handler det mere om at fundraise, så ambitionerne kan få de vinger, I drømmer om? Måske mangler I hjælp til at formidle projektet med film, grafik eller ord? Hos Karmanaut kan vi stille de svære spørgsmål, udfordre ideerne, inspirere og sikre, at projektet bliver skåret helt skarpt til. Brug os nogle få timer eller til et længere forløb, hvor vi er jeres wing-man hele vejen.",
    ],
  },
  {
    slug: "kreative-koncepter",
    title: "Kreative Koncepter",
    icon: siteConfig.icons.kreativeKoncepter,
    photo: casePhoto(
      "ai-musik/post-its-paa-gulvet",
      "Gule post-its med ord som Rock, Sved og Highfive spredt ud på gulvet",
      1600,
      1066,
    ),
    sidePhoto: foredragPhotos.charlotte,
    navDescription: "Kampagner, events og firmafester.",
    description:
      "Om du mangler kreativ sparring til kampagner, projekter, events eller firmafester så hjælper vi processen i mål. Vi har arbejdet med kreativ konceptudvikling i 20 år og arbejder målrettet og fokuseret med idéudvikling.",
    contentTitle: "Er ideerne gået på autopilot?",
    body: [
      "Det er ingen kunst at få en ide - eller mange. Det svære bliver at finde den idé, der får mennesker til at stoppe op, smile eller handle. Og det er sjældent den allerførste ide, I får. Brug os til at vende tingene på hovedet, til vi sammen finder det, der føles helt rigtigt og giver mening for jer.",
      "Når vi arbejder med kreativitet, skal det først og fremmest være fyldt med energi. Hvor alt er muligt, og hvor alle har lyst til at være med. Post-its flyver igennem rummet, kaffen bliver kold og en pludselig tanke udvikler sig den idé, alle kan se sig selv i.",
      "Måske brainstormer vi i fællesskab. Måske overlader I i stedet den del til os. Og så vender vi tilbage, når vi er klar til at trykprøve én eller flere ideer sammen med jer. Uanset hvordan processen bliver, vil vi udvikle et kreativt koncept, som føles helt rigtigt i maven.",
    ],
  },
  {
    slug: "faellesskab-og-team",
    title: "Fællesskab og team",
    icon: siteConfig.icons.faellesskab,
    photo: casePhoto(
      "ai-musik/charlotte-sammenhold",
      "Charlotte smiler og holder en seddel med ordet Sammenhold",
      1600,
      1066,
      "25% 12%",
    ),
    sidePhoto: casePhoto(
      "ai-musik/sammenhold",
      "En gul seddel med ordet Sammenhold hængt op med en knappenål",
      1600,
      1066,
    ),
    navDescription: "Få alle med på holdet — lært i LykkeLiga.",
    description:
      "Fra vores arbejde med LykkeLiga har vi lært at fællesskab og teamfølelse decideret er livsdefinerende. Vi arbejder med at styrke fællesskab i virksomheder - bl.a. gennem spil og kreative workshops.",
    contentTitle: "Alle med på holdet",
    body: [
      "Hvordan kan I bygge et fællesskab, som jeres team har lyst til at være en del af? En kultur, som giver en følelse af at høre til. At blive set. Og anerkendt for det, man kan? Med Karmanaut hjælper vi jer til at (gen)opdage jeres fælles identitet - og gøre den til en styrke internt og eksternt.",
      "I kender det måske allerede: En ny medarbejder står på sidelinjen og bliver ikke inviteret ind. Afdelinger bliver øer og arbejder i forskellige spor. Fastholdelse af medarbejdere er svær, fordi de ikke føler, at de hører til. Rekrutteringen bærer ikke frugt, fordi ingen ved, hvad I rigtig står for.",
      "Vi kan ikke komme og skabe jeres kultur på en eftermiddag. Vi kan heller ikke fremme holdfølelse, fordi vi siger, at det er vigtigt. Men vi kan åbne jeres øjne for hinandens styrker. Få jer til at grine sammen. Opbygge nye fælles historier, som ikke kun handler om, hvem der drak mest til julefrokosten. Måske starter det med ledelsen? Måske skal hele teamet samles. Måske er det konkrete værktøjer, som I selv kan bruge i hverdagen til at opbygge et “vi”? Måske handler det om målrettet hjælp til rekruttering eller onboarding? Fortæl os hvor skoen trykker - så kommer vi med en plan og forslag til handling.",
    ],
  },
];

export function getKarmaPillarHref(slug: string) {
  return `/karma/${slug}`;
}

export function getKarmaPillarBySlug(slug: string) {
  return karmaPillars.find((pillar) => pillar.slug === slug);
}

export const karmaPillarsWithHref = karmaPillars.map((pillar) => ({
  ...pillar,
  href: getKarmaPillarHref(pillar.slug),
}));
