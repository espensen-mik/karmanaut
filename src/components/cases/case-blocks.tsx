import { ArrowUpRight } from "lucide-react";

import { MuxVideo } from "@/components/cases/mux-video";
import { TrackList } from "@/components/cases/track-list";
import { ForedragImage } from "@/components/foredrag/foredrag-image";
import { Container } from "@/components/layout/container";
import type { CaseBlock } from "@/lib/constants/cases";
import { cn } from "@/lib/utils/cn";

/**
 * Long-read layout: on desktop the text sits in a column offset by a quarter
 * of the width, and chapter numbers hang in the space to its left.
 */
const textColumn = "lg:pl-[25%]";

function Prose({ paragraphs, lead }: { paragraphs: readonly string[]; lead?: boolean }) {
  return (
    <Container>
      <div className={textColumn}>
        <div
          className={cn(
            "flex max-w-[680px] flex-col gap-6",
            lead
              ? "text-[22px] leading-[1.5] text-navy lg:text-[28px] lg:leading-[1.45]"
              : "text-lg leading-[1.8] text-navy/85",
          )}
        >
          {paragraphs.map((paragraph, index) => (
            <p key={index}>{paragraph}</p>
          ))}
        </div>
      </div>
    </Container>
  );
}

function Block({ block }: { block: CaseBlock }) {
  switch (block.type) {
    case "chapter":
      return (
        <Container className="mt-20 lg:mt-28">
          <div className="grid gap-2 border-t-2 border-navy pt-5 lg:grid-cols-[25%_1fr] lg:gap-0 lg:pt-6">
            <span className="font-display text-5xl leading-none text-coral lg:text-[96px]">
              {block.number}
            </span>
            <h2 className="text-display-lg font-display text-navy">{block.title}</h2>
          </div>
        </Container>
      );

    case "text":
      return <Prose paragraphs={block.paragraphs} lead={block.lead} />;

    case "quote":
      return (
        <Container>
          <figure className={textColumn}>
            <span aria-hidden="true" className="block h-12 font-display text-[120px] leading-none text-coral">
              “
            </span>
            <blockquote className="flex max-w-[760px] flex-col gap-4 text-[22px] font-medium leading-[1.45] text-navy lg:text-[28px]">
              {block.text.map((line, index) => (
                <p key={index}>{line}</p>
              ))}
            </blockquote>
            <figcaption className="mt-6 text-base">
              <span className="font-semibold text-navy">{block.name}</span>
              {block.role ? <span className="text-navy/65"> · {block.role}</span> : null}
            </figcaption>
          </figure>
        </Container>
      );

    case "stats":
      return (
        <section className="bg-navy py-12 text-cream lg:py-16">
          <Container>
            <dl className="grid grid-cols-2 gap-x-6 gap-y-10 lg:grid-cols-4">
              {block.items.map((item) => (
                <div key={item.label} className="flex flex-col-reverse border-t border-cream/20 pt-4">
                  <dt className="mt-2 text-base leading-snug text-cream/80">{item.label}</dt>
                  <dd className="font-display text-[56px] leading-none text-coral-light lg:text-[80px]">
                    {item.value}
                  </dd>
                </div>
              ))}
            </dl>
          </Container>
        </section>
      );

    case "video":
      if (block.portrait) {
        return (
          <Container>
            <figure className={cn(textColumn, "flex flex-col gap-8 sm:flex-row sm:items-end")}>
              <MuxVideo
                playbackId={block.playbackId}
                title={block.title}
                portrait
                className="w-full max-w-[260px] shrink-0 sm:max-w-[340px]"
              />
              <figcaption className="max-w-sm pb-2">
                <p className="text-xs font-semibold uppercase tracking-[0.14em] text-coral-dark">
                  Musikvideo
                </p>
                <p className="mt-2 font-display text-5xl leading-none text-navy">{block.title}</p>
                {block.caption ? <p className="mt-3 text-base text-navy/70">{block.caption}</p> : null}
                {block.details ? (
                  <dl className="mt-6 border-t border-navy/15">
                    {block.details.map((detail) => (
                      <div key={detail.label} className="flex gap-4 border-b border-navy/15 py-2.5 text-sm">
                        <dt className="w-16 shrink-0 font-semibold text-navy/60">{detail.label}</dt>
                        <dd className="text-navy">{detail.value}</dd>
                      </div>
                    ))}
                  </dl>
                ) : null}
              </figcaption>
            </figure>
          </Container>
        );
      }
      return (
        <Container>
          <figure>
            <MuxVideo playbackId={block.playbackId} title={block.title} />
            {block.caption ? (
              <figcaption className="mt-3 text-sm text-navy/65">{block.caption}</figcaption>
            ) : null}
          </figure>
        </Container>
      );

    case "videos":
      return (
        <section className="bg-cream-dark py-14 lg:py-20">
          <Container>
            <div className="grid gap-6 border-t-2 border-navy pt-5 lg:grid-cols-[25%_1fr] lg:gap-0 lg:pt-6">
              <h3 className="font-display text-[40px] leading-none text-navy lg:pr-8 lg:text-5xl">{block.title}</h3>
              {block.intro || block.link ? (
                <div className="max-w-[680px]">
                  {block.intro ? (
                    <p className="text-lg leading-[1.8] text-navy/85">{block.intro}</p>
                  ) : null}
                  {block.link ? (
                    <a
                      href={block.link.href}
                      target="_blank"
                      rel="noreferrer"
                      className="mt-5 inline-flex items-center gap-1.5 border-b-2 border-coral pb-0.5 text-base font-semibold text-navy hover:text-coral-dark"
                    >
                      {block.link.label}
                      <ArrowUpRight className="size-4" aria-hidden="true" />
                    </a>
                  ) : null}
                </div>
              ) : null}
            </div>
            <ul
              className={cn(
                "mt-10 grid gap-8 md:gap-6",
                block.items.length === 2 ? "md:grid-cols-2" : "md:grid-cols-3",
              )}
            >
              {block.items.map((video) => {
                const meta = [video.by, video.duration].filter(Boolean).join(" · ");
                return (
                  <li key={video.playbackId}>
                    <MuxVideo playbackId={video.playbackId} title={video.title} />
                    <p className="mt-3 font-display text-[28px] leading-tight text-navy">{video.title}</p>
                    {meta ? <p className="text-sm text-navy/65">{meta}</p> : null}
                  </li>
                );
              })}
            </ul>
          </Container>
        </section>
      );

    case "photo":
      if (block.size === "full") {
        return (
          <figure>
            <ForedragImage
              photo={block.photo}
              className="aspect-[16/9] w-full lg:aspect-[21/9]"
              sizes="100vw"
            />
            {block.caption ? (
              <Container>
                <figcaption className="mt-3 text-sm text-navy/65">{block.caption}</figcaption>
              </Container>
            ) : null}
          </figure>
        );
      }
      return (
        <Container>
          <figure>
            <ForedragImage
              photo={block.photo}
              className="aspect-[3/2]"
              sizes="(min-width: 1280px) 1216px, 100vw"
            />
            {block.caption ? (
              <figcaption className="mt-3 text-sm text-navy/65">{block.caption}</figcaption>
            ) : null}
          </figure>
        </Container>
      );

    case "photoText": {
      const photoLeft = block.photoSide === "left";
      return (
        <Container>
          <div className="grid items-start gap-10 lg:grid-cols-[1.1fr_0.9fr] lg:gap-20">
            <div className={cn("flex flex-col gap-6 lg:pt-4", photoLeft && "lg:order-2")}>
              {block.title ? (
                <h3 className="font-display text-[40px] leading-none text-navy lg:text-5xl">{block.title}</h3>
              ) : null}
              {block.paragraphs.map((paragraph, index) => (
                <p key={index} className="max-w-[640px] text-lg leading-[1.8] text-navy/85">
                  {paragraph}
                </p>
              ))}
            </div>
            <ForedragImage
              photo={block.photo}
              className={cn("aspect-[4/5]", photoLeft && "lg:order-1")}
              sizes="(min-width: 1024px) 520px, 100vw"
            />
          </div>
        </Container>
      );
    }

    case "photoSplit": {
      const photoRight = block.photoSide === "right";
      return (
        <section className="grid bg-cream-light lg:grid-cols-2">
          <ForedragImage
            photo={block.photo}
            className={cn("aspect-[16/10] lg:aspect-auto lg:min-h-[620px]", photoRight && "lg:order-2")}
            sizes="(min-width: 1024px) 50vw, 100vw"
          />
          <div className="flex flex-col justify-center px-6 py-14 sm:px-10 lg:px-16 lg:py-20">
            <h3 className="text-display-lg font-display text-navy">{block.title}</h3>
            <ol className="mt-8 max-w-lg">
              {block.items.map((item, index) => (
                <li key={item} className="flex gap-5 border-t border-navy/15 py-5 last:border-b">
                  <span className="font-display text-4xl leading-none text-coral">{index + 1}</span>
                  <span className="text-lg leading-relaxed text-navy/85">{item}</span>
                </li>
              ))}
            </ol>
          </div>
        </section>
      );
    }

    case "gallery":
      return (
        <section>
          {block.title ? (
            <Container>
              <h3 className="mb-5 font-display text-[32px] leading-none text-navy">{block.title}</h3>
            </Container>
          ) : null}
          <ul className="grid auto-rows-[180px] grid-flow-dense grid-cols-2 gap-1.5 sm:auto-rows-[240px] lg:auto-rows-[280px] lg:grid-cols-4">
            {block.items.map((item, index) => {
              return (
                <li
                  key={item.photo.src}
                  className={cn(
                    "relative",
                    item.layout === "big" && "col-span-2 row-span-2",
                    item.layout === "tall" && "row-span-2",
                  )}
                >
                  <ForedragImage
                    photo={item.photo}
                    className="size-full"
                    sizes={
                      item.layout === "big"
                        ? "(min-width: 1024px) 50vw, 100vw"
                        : "(min-width: 1024px) 25vw, 50vw"
                    }
                  />
                  <p className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-navy-dark/80 to-transparent px-3 pb-2.5 pt-8 text-[13px] leading-snug text-cream sm:text-sm">
                    <span className="mr-1.5 font-semibold text-coral-light">
                      {String(index + 1).padStart(2, "0")}
                    </span>
                    {item.caption}
                  </p>
                </li>
              );
            })}
          </ul>
        </section>
      );

    case "steps":
      return (
        <Container>
          {block.title ? (
            <h3 className="font-display text-[32px] leading-none text-navy">{block.title}</h3>
          ) : null}
          <ol className="mt-6 grid gap-8 sm:grid-cols-2 lg:grid-cols-4 lg:gap-6">
            {block.items.map((step, index) => (
              <li key={step.title} className="border-t-2 border-navy pt-4">
                <span className="text-sm font-semibold text-coral-dark">
                  Trin {String(index + 1).padStart(2, "0")}
                </span>
                <p className="mt-1 font-display text-[28px] leading-none text-navy">{step.title}</p>
                <p className="mt-2 text-base leading-relaxed text-navy/75">{step.text}</p>
              </li>
            ))}
          </ol>
        </Container>
      );

    case "tracks":
      return (
        <Container>
          <div className={textColumn}>
            <div className="max-w-[760px]">
              <div className="flex flex-wrap items-end justify-between gap-4">
                <h3 className="font-display text-[40px] leading-none text-navy lg:text-5xl">{block.title}</h3>
                {block.link ? (
                  <a
                    href={block.link.href}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-1.5 border-b-2 border-coral pb-0.5 text-sm font-semibold text-navy hover:text-coral-dark"
                  >
                    {block.link.label}
                    <ArrowUpRight className="size-4" aria-hidden="true" />
                  </a>
                ) : null}
              </div>
              {block.intro ? <p className="mb-6 mt-3 text-base text-navy/70">{block.intro}</p> : null}
              <TrackList items={block.items} />
            </div>
          </div>
        </Container>
      );

    case "lessons":
      return (
        <Container>
          <div className={textColumn}>
            <h3 className="sr-only">{block.title}</h3>
            <ol className="grid gap-x-10 md:grid-cols-2">
              {block.items.map((lesson, index) => (
                <li key={lesson.title} className="flex gap-4 border-t border-navy/15 py-6">
                  <span className="w-9 shrink-0 font-display text-4xl leading-none text-coral">
                    {String(index + 1).padStart(2, "0")}
                  </span>
                  <div>
                    <p className="text-lg font-semibold leading-snug text-navy">{lesson.title}</p>
                    <p className="mt-2 text-base leading-relaxed text-navy/75">{lesson.text}</p>
                  </div>
                </li>
              ))}
            </ol>
          </div>
        </Container>
      );
  }
}

/** Renders a case's blocks with long-read spacing between them. */
export function CaseBlocks({ blocks }: { blocks: readonly CaseBlock[] }) {
  return (
    <div className="flex flex-col gap-10 lg:gap-14">
      {blocks.map((block, index) => (
        <Block key={index} block={block} />
      ))}
    </div>
  );
}
