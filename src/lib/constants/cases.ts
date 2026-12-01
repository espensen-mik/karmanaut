/**
 * Karmanaut cases. Each case becomes a long read at /cases/<slug>.
 *
 * A case is a list of `blocks` rendered top to bottom, so a new case is
 * mostly writing: pick the blocks you need and fill them in.
 */

import type { ForedragPhoto } from "@/lib/constants/foredrag";

export type CasePhoto = ForedragPhoto;

export type CaseBlock =
  /** Starts a chapter: big number, title and a rule above. */
  | { type: "chapter"; number: string; title: string }
  /** Body text, one string per paragraph. `lead` makes it larger. */
  | { type: "text"; paragraphs: readonly string[]; lead?: boolean }
  | { type: "quote"; text: readonly string[]; name: string; role?: string }
  /** Big numbers on a navy band. */
  | { type: "stats"; items: readonly { value: string; label: string }[] }
  /** One Mux video. `portrait` for phone videos, shown beside the text. */
  | {
      type: "video";
      playbackId: string;
      title: string;
      caption?: string;
      portrait?: boolean;
      details?: readonly { label: string; value: string }[];
    }
  /**
   * Several Mux videos side by side, smaller than a single video.
   * Two items sit in two columns, three or more in three.
   */
  | {
      type: "videos";
      title: string;
      intro?: string;
      link?: { label: string; href: string };
      items: readonly { playbackId: string; title: string; by?: string; duration?: string }[];
    }
  | { type: "photo"; photo: CasePhoto; caption?: string; size?: "wide" | "full" }
  /** Text beside a tall photo, like "Om foredraget" on the talk pages. */
  | {
      type: "photoText";
      photo: CasePhoto;
      title?: string;
      paragraphs: readonly string[];
      /** Which side the photo sits on (desktop). Default: right. */
      photoSide?: "left" | "right";
    }
  /** A photo running to the page edge, with a numbered list beside it. */
  | {
      type: "photoSplit";
      photo: CasePhoto;
      title: string;
      items: readonly string[];
      photoSide?: "left" | "right";
    }
  /** Edge-to-edge photo mosaic with numbered captions. */
  | {
      type: "gallery";
      title?: string;
      /** "big" = 2×2 cells, "tall" = 1×2. Fill whole rows of four on desktop. */
      items: readonly { photo: CasePhoto; caption: string; layout?: "big" | "tall" }[];
    }
  | { type: "steps"; title?: string; items: readonly { title: string; text: string }[] }
  /** Song list with play buttons. */
  | {
      type: "tracks";
      title: string;
      intro?: string;
      link?: { label: string; href: string };
      items: readonly { title: string; by: string; audio: string; cover: string }[];
    }
  | { type: "lessons"; title: string; items: readonly { title: string; text: string }[] };

export type Case = {
  slug: string;
  /** Placeholder case: visible locally, hidden on the live site. */
  draft?: boolean;
  client: string;
  title: string;
  /** One line under the title. */
  tagline: string;
  /** Short text for the overview and link previews. */
  summary: string;
  year: string;
  services: readonly string[];
  readingTime: string;
  photo: CasePhoto;
  /**
   * "overlay" (default): title on top of a full-width photo.
   * "split": title beside the photo — for portrait or close-up photos.
   */
  heroLayout?: "overlay" | "split";
  /** Photo beside the closing "Skal vi skabe noget lignende" section. */
  ctaPhoto?: CasePhoto;
  blocks: readonly CaseBlock[];
  credits: readonly { label: string; value: string }[];
  /** A talk that tells this case on stage. */
  relatedForedrag?: string;
};

const aiMusikPhoto = (
  name: string,
  alt: string,
  options: { width?: number; height?: number; position?: string } = {},
): CasePhoto => ({
  src: `/foto/cases/ai-musik/${name}.jpg`,
  alt,
  width: options.width ?? 1600,
  height: options.height ?? 1066,
  position: options.position,
});

const vardigPhoto = (
  name: string,
  alt: string,
  options: { portrait?: boolean; position?: string } = {},
): CasePhoto => ({
  src: `/foto/cases/vardig/${name}.jpg`,
  alt,
  width: options.portrait ? 1600 : 2400,
  height: options.portrait ? 2400 : 1600,
  position: options.position,
});

const northShorePhoto = (
  name: string,
  alt: string,
  size: { width: number; height: number },
  position?: string,
): CasePhoto => ({ src: `/foto/cases/north-shore/${name}.jpg`, alt, ...size, position });

const allCases: readonly Case[] = [
  {
    slug: "livet-paa-sidelinjen",
    client: "Foreningen Værdig",
    title: "Livet på sidelinjen",
    tagline: "En dokumentarisk kampagne om de pårørende, der venter, når ens nærmeste står på venteliste til et nyt organ.",
    summary:
      "Tre film for Foreningen Værdig, der går helt tæt på ægtefæller, forældre og søskende til mennesker, der venter på et donororgan.",
    year: "2026",
    services: ["Planlægning", "Video", "Foto"],
    readingTime: "3 min.",
    heroLayout: "split",
    photo: vardigPhoto(
      "skaal-paa-hospitalet",
      "En mand i hospitalsseng skåler i champagne med en glad kvinde ved sin side",
      { portrait: true, position: "50% 30%" },
    ),
    ctaPhoto: vardigPhoto("thomas-til-dialyse", "Thomas til dialyse i samtale med en besøgende", {
      position: "40% 50%",
    }),
    blocks: [
      {
        type: "text",
        lead: true,
        paragraphs: [
          "“Jeg ville så gerne sige tak, men det kan jeg ikke.” Der er blanke øjne hos Mogens Jensen, der sidder hjemme i sin stue i Skive. For mange år siden modtog han en donornyre. Det gav ham livet tilbage. Nu venter han utålmodigt på, at sønnen Thomas også skal være heldig. Den arvelige nyresygdom fylder alting i familien – ikke bare for Thomas.",
        ],
      },
      {
        type: "video",
        playbackId: "0279kjvC4HPsL201wuoLyzLw3dFyG4msJ8j01FnMyxX6d4",
        title: "Livet på sidelinjen – Mogens",
        caption: "Livet på sidelinjen – Mogens, far til nyrepatient",
      },
      {
        type: "photoText",
        photo: vardigPhoto("mogens", "Mogens sidder i sin lænestol derhjemme", { position: "58% 40%" }),
        paragraphs: [
          "“Livet på sidelinjen” er en dokumentarisk kampagne, der går helt tæt på de mennesker, der står ved siden af. Ægtefæller, forældre, søskende til mennesker, der venter på donororganer. Vi møder tre konkrete familiemedlemmer, der fortæller ærligt og inderligt om de følelser, der dagligt går igennem dem. Frygten, forventningen, utålmodigheden.",
          "Karmanaut har planlagt, produceret video og foto. Men den største opgave var at komme under huden på familien. Opgaver som denne handler ikke om lyssætning eller lukketid – det handler om fortrolighed og om at skabe indhold, der er ægte.",
        ],
      },
      {
        type: "photo",
        size: "full",
        photo: vardigPhoto("haand-med-drop", "En hånd med drop hviler på et knæ under dialyse", {
          position: "50% 55%",
        }),
      },
      {
        type: "videos",
        title: "Fakta om projektet",
        intro:
          "Organdonation handler ofte om modtageren. Om de tanker og bekymringer, der kan være forbundet med at skulle vente på, at et egnet organ er klar. Hvad med de pårørende? Hvordan føles det at stå på sidelinjen, når ens barn eller partner er på venteliste til et nyt organ? Sammen med Foreningen Værdig har Karmanaut lavet 3 film, der på hver sin måde stiller skarpt på de pårørendes stemme.",
        link: {
          label: "Se kampagnen hos Foreningen Værdig",
          href: "https://vaerdig.org/pages/livet-pa-sidelinjen-nar-organdonation-berorer-hele-familien",
        },
        items: [
          {
            playbackId: "dhschcD4aVjKJ02hZXHWqhdneUoAjRMylwBDy8xzyFQs",
            title: "Jeanett",
            by: "Hustru til nyrepatient",
          },
          {
            playbackId: "QwfLcd702QX2ZrgY6kwrT85Q1NCP25BQWsZ55jamY01Ag",
            title: "Tasja",
            by: "Hustru til nyrepatient",
          },
        ],
      },
    ],
    credits: [
      { label: "Kunde", value: "Foreningen Værdig" },
      { label: "Planlægning, video og foto", value: "Karmanaut" },
      {
        label: "Støttet af",
        value: "Indenrigs- og Sundhedsministeriet som en del af Tag Stilling-partnerskabet",
      },
    ],
  },
  {
    slug: "de-maritime-huse",
    client: "North Shore Surf",
    title: "De Maritime Huse",
    tagline:
      "Konceptoplægget, der skulle vinde forpagtningen af den nye surfcafé ved Løkken Strand – og gjorde det.",
    summary:
      "Brødrene Brix havde brugt 10 år på at skabe et surfmiljø i Løkken. Da caféen kom i udbud, hjalp vi dem med det konceptoplæg, der vandt forpagtningen af De Maritime Huse.",
    year: "2024",
    services: ["Konceptudvikling", "Kommunikation", "Design"],
    readingTime: "3 min.",
    photo: northShorePhoto(
      "surfere-gaar-i-vandet",
      "Surfskoleelever i North Shore Surf-trøjer går ud i vandet med deres boards ved Løkken",
      { width: 2304, height: 1536 },
      "50% 80%",
    ),
    ctaPhoto: northShorePhoto(
      "to-surfere-paa-boelgen",
      "To surfere rider på den samme bølge",
      { width: 2048, height: 1366 },
      "45% 50%",
    ),
    blocks: [
      {
        type: "text",
        lead: true,
        paragraphs: [
          "10 år. Så længe havde brødrene Kasper og Jonas Brix svedt, blødt og kæmpet for at skabe et helt nyt surfmiljø omkring den gamle iskiosk ved Løkken Strand. Sammen havde de ikke bare opbygget virksomheden North Shore Surf – de havde opbygget en hel kultur omkring surfing i Løkken. Givet byen et helt nyt liv.",
        ],
      },
      {
        type: "photo",
        size: "full",
        photo: northShorePhoto(
          "faellesbillede-ved-surfcafeen",
          "Hundredvis af mennesker med armene i vejret foran North Shore Surfs café i klitterne",
          { width: 2048, height: 932 },
          "50% 40%",
        ),
        caption: "North Shore Surf og den gamle surfcafé ved Løkken Strand",
      },

      { type: "chapter", number: "01", title: "Mere end en opgave" },
      {
        type: "text",
        paragraphs: [
          "Da Hjørring Kommune i samarbejde med bl.a. Realdania planlagde at rive den gamle iskiosk/surfcafé ned til fordel for en ny moderne café, blev forpagtningen af bygningerne sendt i åbent udbud. Brødrene henvendte sig til os for hjælp til at skabe og beskrive et koncept, der skulle vinde forpagtningsaftalen.",
          "Og det var tydeligvis ikke bare en “opgave”… det var livsnerve, hjerte og sjæl. Brødrene SKULLE vinde forpagtningen – ellers ville deres verden synke i grus.",
        ],
      },
      {
        type: "gallery",
        items: [
          {
            layout: "big",
            photo: northShorePhoto(
              "maritime-huse-pladsen",
              "Visualisering af pladsen ved De Maritime Huse med surfere på vej mod stranden",
              { width: 1392, height: 924 },
              "50% 85%",
            ),
            caption: "De Maritime Huse · Visualisering: Arkitektfirmaet Hovaldt",
          },
          {
            layout: "big",
            photo: northShorePhoto(
              "maritime-huse-cafeen",
              "Visualisering af den nye café ved De Maritime Huse med fiskerbåde på stranden",
              { width: 1390, height: 922 },
              "60% 85%",
            ),
            caption: "Den nye café · Visualisering: Arkitektfirmaet Hovaldt",
          },
        ],
      },

      { type: "chapter", number: "02", title: "Konceptet der vandt" },
      {
        type: "text",
        paragraphs: [
          "Vi udarbejdede i tæt samarbejde med brødrene Brix et kreativt og levende konceptoplæg, der tydeligt formidlede den ild, som de havde for projektet. North Shore Surf vandt forpagtningen i konkurrence med flere andre bud – og i dag er North Shore Surf og den nye café et centrum for surfkulturen i Nordjylland.",
        ],
      },
      {
        type: "photo",
        photo: northShorePhoto(
          "konceptoplaeg",
          "Opslag fra konceptoplægget til De Maritime Huse lagt ud side om side",
          { width: 1920, height: 1280 },
        ),
        caption: "Konceptoplægget, North Shore Surf afleverede til Hjørring Kommune",
      },
      {
        type: "quote",
        text: [
          "Da vi hos North Shore Surf skulle byde på forpagtningen af De Maritime Huse og genvinde vores surfcafé, hjalp Mikael os med at udvikle og beskrive vores koncept. Vi ledte efter én, der kunne forstå vores rejse – og især de følelser, der er forbundet med 10 års flid og alt, hvad det indebærer.",
          "Samarbejdet var nemt og effektivt, fordi Mikael med sin store erfaringsrygsæk hjalp os med både at komme i mål inden for den aftalte tid og den økonomiske ramme. Vi afleverede et flot, visuelt og gennemarbejdet materiale til kommunen – og vi vandt forpagtningen af caféen.",
          "Et løkkendarisk samarbejde!",
        ],
        name: "Kasper Brix",
        role: "North Shore Surf",
      },
    ],
    credits: [
      { label: "Kunde", value: "North Shore Surf" },
      { label: "Koncept og konceptoplæg", value: "Karmanaut i samarbejde med Kasper og Jonas Brix" },
      { label: "Visualiseringer", value: "Arkitektfirmaet Hovaldt" },
    ],
  },
  {
    slug: "ai-musik",
    // On hold: not decided yet whether this becomes a Karmanaut case.
    draft: true,
    client: "LykkeLiga",
    title: "Da håndboldspillerne blev musikstjerner",
    tagline:
      "Hvordan generativ AI gjorde børn og unge med funktionsnedsættelser til sangskrivere — og gav dem musik, de selv ejer.",
    summary:
      "Sammen med fem håndboldklubber lod vi spillerne selv skrive deres sange. Resultatet: ti nye numre, tre musikvideoer og en opvarmning, der aldrig har været mere energisk.",
    year: "2025–2026",
    services: ["Kreative koncepter", "Workshops", "AI"],
    readingTime: "8 min.",
    photo: aiMusikPhoto(
      "spillere-haand-i-vejret",
      "LykkeLiga-spillere i grønne trøjer følger med i workshoppen, mens en spiller rækker hånden i vejret",
      { position: "50% 35%" },
    ),
    relatedForedrag: "ai-i-virkeligheden",
    blocks: [
      {
        type: "text",
        lead: true,
        paragraphs: [
          "Hvad sker der, når man giver børn og unge med funktionsnedsættelser de kreative tøjler — og lader AI klare resten? For LykkeLiga, Danmarks Lykkeligste Håndboldliga, satte vi os for at finde ud af det.",
        ],
      },
      {
        type: "stats",
        items: [
          { value: "5", label: "håndboldklubber over hele landet" },
          { value: "10", label: "nye sange skrevet af spillerne" },
          { value: "3", label: "musikvideoer med holdene i hovedrollen" },
          { value: "100.000+", label: "visninger på den første video" },
        ],
      },

      { type: "chapter", number: "01", title: "Musik virker" },
      {
        type: "text",
        paragraphs: [
          "Efter mange år på halgulvet ved vi én ting: Motivation er alt. Og musik er et af de stærkeste redskaber til at få kroppe i bevægelse. Spillerne hopper og danser til popsange og børnesange — men de giver den allermest gas til sange, de føler er deres egne.",
          "Problemet er, at det er dyrt, langsomt og besværligt at producere musik. Indtil nu. Med generativ AI kan man lave en færdigproduceret sang ud fra en kort tekst. Pludselig kan alle blive sangskrivere — også dem, der ikke kan synge rent, spille et instrument eller skrive en tekst fra bunden.",
        ],
      },

      { type: "chapter", number: "02", title: "Det startede med en optur" },
      {
        type: "video",
        portrait: true,
        playbackId: "VSpQYni02bTHEgU8e23nJLzpGMnjJmIp5WplodXDhPrQ",
        title: "Optur",
        caption: "Kaya & Magda · Filmet på en iPhone i Norge",
        details: [
          { label: "Tekst", value: "Kaya og Magda" },
          { label: "Musik", value: "Suno, styret af Mikael" },
          { label: "Video", value: "iPhone, norsk natur" },
        ],
      },
      {
        type: "text",
        paragraphs: [
          "Idéen opstod en eftermiddag i Norge. Kaya og Magda — to LykkeLiga-spillere og bedste veninder — var på tur, og musiktjenesten Suno var lige kommet i en ny version.",
          "Mikael satte sig med telefonen. Pigerne kom med ordene: at de spiller håndbold dagen lang, at Magda er et lyn, og at deres briller er cool. Suno lavede musikken, og sangen fik navnet “Optur”. Samme eftermiddag optog de musikvideoen mellem birketræerne. Uden manuskript, uden filmhold.",
          "Videoen blev delt på sociale medier og rundede hurtigt 100.000 visninger.",
        ],
      },
      {
        type: "quote",
        text: ["Det var lige godt satans… Det her må vi kunne bruge til noget."],
        name: "Mikael Espensen",
        role: "Kayas far og karmanaut",
      },

      { type: "chapter", number: "03", title: "Workshops på halgulvet" },
      {
        type: "text",
        paragraphs: [
          "Vi inviterede fem LykkeLiga-klubber fra hele landet med. Eneste krav: Spillerne skulle have lyst til en ny, sjov aktivitet. Målet var ti sange — to fra hver klub — som bagefter skulle deles med hele fællesskabet.",
          "Vi besøgte hver klub to gange. Først til en brainstorm med papir, spørgsmål og en soundboks. Nogle gange i en rundkreds på halgulvet, andre gange i klublokalet. Efter 20–30 minutter havde vi ord og idéer nok til to sangtekster.",
        ],
      },
      {
        type: "steps",
        title: "Sådan skrev spillerne deres sange",
        items: [
          { title: "Brainstorm", text: "Alle input er velkomne: ord og følelser om håndbold og fællesskab." },
          { title: "To overskrifter", text: "Holdet bliver sammen enige om temaerne for deres to sange." },
          { title: "Ord til teksten", text: "Spillerne fylder temaerne med ord. Hvad tænker I, når vi siger “hoppe”?" },
          { title: "Lyden", text: "Vi spiller rytmer i ti stilarter. Kan man lide en, rejser man sig og danser." },
        ],
      },
      {
        type: "text",
        paragraphs: [
          "Beslutningerne blev truffet demokratisk: Flertallet bestemmer. Men i brainstormen var alt åbent, og alle kom til orde. Kunne man ikke udtrykke sig med ord, kunne man bruge tegn eller lyde.",
        ],
      },
      {
        type: "gallery",
        title: "Workshoppen i billeder",
        items: [
          {
            layout: "big",
            photo: aiMusikPhoto("post-its-paa-gulvet", "Gule sedler med spillernes ord spredt ud på gulvet"),
            caption: "Spillernes ord om håndbold — fra “sved” til “highfive”.",
          },
          {
            layout: "tall",
            photo: aiMusikPhoto("en-hel-arm", "En dreng rækker armen højt i vejret", {
              width: 1066,
              height: 1600,
              position: "50% 30%",
            }),
            caption: "Nogle idéer kræver en hel arm.",
          },
          {
            photo: aiMusikPhoto("spiller-lytter", "En spiller i grøn trøje lytter med et smil", {
              position: "45% 40%",
            }),
            caption: "Alle får ordet.",
          },
          {
            photo: aiMusikPhoto(
              "charlotte-sammenhold",
              "Charlotte holder en gul seddel med ordet “Sammenhold” op",
              { position: "25% 40%" },
            ),
            caption: "En overskrift er født.",
          },
        ],
      },
      {
        type: "photo",
        size: "full",
        photo: aiMusikPhoto("sammenhold", "En gul seddel med ordet “Sammenhold” sat fast med en rød nål", {
          position: "45% 50%",
        }),
        caption: "Overskriften er fundet.",
      },

      { type: "chapter", number: "04", title: "Fra ord til melodi" },
      {
        type: "text",
        paragraphs: [
          "Efter brainstormen satte vi spillernes ord sammen til sangtekster, så versefødderne stemte. Teksterne lagde vi ind i AI-musiktjenesten Suno, som genererede melodierne — selvfølgelig i de stilarter, spillerne havde valgt.",
          "Det lyder enkelt. Men kunsten ligger i at bevare spillernes egne ord og stemmer hele vejen, så de kan genkende sig selv i det færdige nummer. AI er værktøjet. Idéerne er deres.",
        ],
      },

      { type: "chapter", number: "05", title: "Releaseparty" },
      {
        type: "text",
        paragraphs: [
          "Nogle uger senere kom vi tilbage til klubberne — med spidse glas, bobler, pailletjakker og guldparykker. Det skulle være en festdag. Spillerne lyste op, da de genkendte deres egne ord i sangene, og flere begyndte at danse.",
          "I tre af klubberne havde spillerne mod på mere: at lave en musikvideo. Resultatet blev tre videoer med vilde dansemoves og holdene i hovedrollen.",
        ],
      },
      {
        type: "videos",
        title: "Holdene på lærredet",
        intro: "Musikken er lavet med AI ud fra holdenes egne tekster. Videoerne er optaget sammen med holdene.",
        items: [
          {
            playbackId: "8BCnINjKjt5x1qIApaQ5x86gQ00EtXiGC6AfPXk721KQ",
            title: "Sammen med Lars er vi superstars",
            by: "Ravnsborg Vikings · Nakskov",
            duration: "2:15",
          },
          {
            playbackId: "I6j301MIXzG01ujXOao2yx02NxowO602sjUtByvoEcg4828",
            title: "Vi er Sammenholdet",
            by: "Guldgåsen · Vordingborg",
            duration: "2:47",
          },
          {
            playbackId: "sCqO2qayvy6uJM00HsDdp4Fdhg8mIq41fz7HbFfGDI004",
            title: "Sårn gør jeg når jeg scorer",
            by: "Kvie Sø YoungStars · Ansager",
            duration: "3:25",
          },
        ],
      },
      {
        type: "quote",
        text: [
          "Det var og er stadig et kæmpe hit. Spillerne er stolte og har en stor glæde ved, at de har fået lov til at lave sange. Og endda også en musikvideo oveni.",
          "Det har givet dem et helt specielt fællesskab. Og især, at de er blevet set og hørt — og spurgt om, hvad de tænker, en sang kunne handle om.",
        ],
        name: "Heidi Lykke Nielsen Christensen",
        role: "Guldgåsen Vordingborg",
      },

      { type: "chapter", number: "06", title: "Musik til hele fællesskabet" },
      {
        type: "text",
        paragraphs: [
          "Sangene skulle ikke ligge gemt på en hjemmeside. Derfor samlede vi dem i en webapp, LykkeMusik, hvor spillere og trænere kan hente dem ned på telefonen eller iPad'en.",
          "I dag er sangene en fast del af opvarmningen i mange klubber, og de bliver spillet, når hele fællesskabet samles til stævner og fest.",
        ],
      },
      {
        type: "tracks",
        title: "Pladen",
        intro: "Alle ti sange. Teksterne er spillernes egne ord, melodierne er lavet med Suno.",
        link: { label: "Åbn LykkeMusik", href: "https://musik.lykkeliga.dk" },
        items: [
          { title: "Hop hop hop", by: "TMS Ringsted", audio: "https://lykkeliga.dk/wp-content/uploads/2026/03/Hop-hop-hop.mp3", cover: "https://lykkeliga.dk/wp-content/uploads/2026/03/Hophophop.jpg" },
          { title: "Nede med at svede", by: "TMS Ringsted", audio: "https://lykkeliga.dk/wp-content/uploads/2026/03/Nede-med-at-svede.mp3", cover: "https://lykkeliga.dk/wp-content/uploads/2026/03/Nedemedatsvede.jpg" },
          { title: "Sammen med Lars er vi superstars", by: "Ravnsborg Vikings", audio: "https://lykkeliga.dk/wp-content/uploads/2026/03/Sammen-med-Lars-er-vi-superstars.mp3", cover: "https://lykkeliga.dk/wp-content/uploads/2026/03/Sammenmedlars.jpg" },
          { title: "Scoresangen", by: "Ravnsborg Vikings", audio: "https://lykkeliga.dk/wp-content/uploads/2026/03/Scoresangen.mp3", cover: "https://lykkeliga.dk/wp-content/uploads/2026/03/Scoresangen.jpg" },
          { title: "Se mine muller", by: "Skive FH", audio: "https://lykkeliga.dk/wp-content/uploads/2026/03/Se-mine-muller.mp3", cover: "https://lykkeliga.dk/wp-content/uploads/2026/03/Se-mine-muller-mp3-image.jpg" },
          { title: "Vi er Sammenholdet", by: "Guldgåsen", audio: "https://lykkeliga.dk/wp-content/uploads/2026/03/Vi-er-Sammenholdet.mp3", cover: "https://lykkeliga.dk/wp-content/uploads/2026/03/Vi-er-Sammenholdet-mp3-image.png" },
          { title: "Vi vinder LykkeCup", by: "Guldgåsen", audio: "https://lykkeliga.dk/wp-content/uploads/2026/03/Vi-vinder-LykkeCup.mp3", cover: "https://lykkeliga.dk/wp-content/uploads/2026/03/Vi-vinder-LykkeCup-mp3-image.png" },
          { title: "Venner viser tænder", by: "Skive FH", audio: "https://lykkeliga.dk/wp-content/uploads/2026/03/Venner-viser-taender.mp3", cover: "https://lykkeliga.dk/wp-content/uploads/2026/03/VENNER-VISER-TAeNDER.png" },
          { title: "Lykken er håndbold", by: "Kvie Sø YoungStars", audio: "https://lykkeliga.dk/wp-content/uploads/2026/04/Lykken-er-haandbold.mp3", cover: "https://lykkeliga.dk/wp-content/uploads/2026/04/lykkenerhaandbold.jpg" },
          { title: "Sårn gør jeg når jeg scorer", by: "Kvie Sø YoungStars", audio: "https://lykkeliga.dk/wp-content/uploads/2026/04/Saarn-goer-jeg-naar-jeg-scorer.mp3", cover: "https://lykkeliga.dk/wp-content/uploads/2026/04/saarngoerjeg.jpg" },
        ],
      },
      {
        type: "quote",
        text: [
          "Eleverne følte ejerskab for musikken, da de kunne genkende deres udsagn. Release Party var festlig, og den energi Mikael & Charlotte kom med, var fed.",
          "Jeg oplever, at det er en stor motivationsfaktor, at eleverne selv er med til at lave deres musik til deres træning.",
        ],
        name: "Susanne Thomsen",
        role: "Træner, Kvie Sø Efterskole",
      },

      { type: "chapter", number: "07", title: "Det tager vi med os" },
      {
        type: "lessons",
        title: "Seks erfaringer",
        items: [
          {
            title: "Ha' en plan — til du har en ny",
            text: "Ét hold er ikke et andet. Vi havde faste overskrifter for dagen, men tiden på hver afhang af spillernes humør og overskud.",
          },
          {
            title: "Variér indholdet",
            text: "Rundkreds, bevægelse og afstemninger. Så kan alle byde ind på den måde, de er mest hjemme i.",
          },
          {
            title: "Ejerskab giver stolthed",
            text: "Spillerne genkendte deres egne ord i sangene — og tog dem til sig med det samme.",
          },
          {
            title: "Processen er lige så vigtig som resultatet",
            text: "Forventningens glæde, at komme til orde, spændingen over at skabe noget. Små film til klubberne mellem besøgene holdt gejsten oppe.",
          },
          {
            title: "AI gør det umulige muligt",
            text: "Man behøver ikke kunne synge eller spille. En idé, et ord, en lyd eller en følelse er nok. AI bliver en kreativ genvej til deltagelse.",
          },
          {
            title: "Den fælles oplevelse er det særlige",
            text: "Det handler ikke kun om at få sin egen sang, men om at have skabt noget sammen — og danse til det.",
          },
        ],
      },
    ],
    credits: [
      { label: "Kunde", value: "LykkeLiga" },
      { label: "Koncept og workshops", value: "Mikael & Charlotte Espensen" },
      {
        label: "Sange",
        value:
          "Spillerne fra Skive fH Håndbold Kids, Kvie Sø Efterskole YoungStars, TMS All Starz, Guldgåsen Vordingborg og Ravnsborg Vikings",
      },
      { label: "Musik", value: "Melodier genereret med Suno ud fra spillernes ord" },
      { label: "Støttet af", value: "Helsefonden" },
    ],
  },
];

/** The cases to show: drafts only appear while developing locally. */
export const cases: readonly Case[] = allCases.filter(
  (item) => !item.draft || process.env.NODE_ENV !== "production",
);

export function getCaseBySlug(slug: string) {
  return cases.find((item) => item.slug === slug);
}

export function getCaseHref(slug: string) {
  return `/cases/${slug}`;
}
