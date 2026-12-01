"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import { Pause, Play } from "lucide-react";

import { cn } from "@/lib/utils/cn";

type Track = { title: string; by: string; audio: string; cover: string };

/** A numbered song list. One song plays at a time. */
export function TrackList({ items }: { items: readonly Track[] }) {
  const audioRef = useRef<HTMLAudioElement | null>(null);
  const [playing, setPlaying] = useState<number | null>(null);

  useEffect(() => {
    const audio = new Audio();
    audio.preload = "none";
    audio.addEventListener("ended", () => setPlaying(null));
    audioRef.current = audio;
    return () => {
      audio.pause();
      audioRef.current = null;
    };
  }, []);

  function toggle(index: number) {
    const audio = audioRef.current;
    if (!audio) return;

    if (playing === index) {
      audio.pause();
      setPlaying(null);
      return;
    }

    audio.src = items[index].audio;
    audio.play().catch(() => setPlaying(null));
    setPlaying(index);
  }

  return (
    <ol className="border-t-2 border-navy">
      {items.map((track, index) => {
        const active = playing === index;
        return (
          <li key={track.audio} className="border-b border-navy/15">
            <button
              type="button"
              onClick={() => toggle(index)}
              aria-pressed={active}
              aria-label={`${active ? "Pause" : "Afspil"} ${track.title} af ${track.by}`}
              className="group flex w-full items-center gap-4 py-3 text-left sm:gap-6"
            >
              <span className="w-7 shrink-0 font-display text-2xl leading-none text-coral">
                {String(index + 1).padStart(2, "0")}
              </span>
              <Image
                src={track.cover}
                alt=""
                width={56}
                height={56}
                className="size-12 shrink-0 object-cover sm:size-14"
              />
              <span className="min-w-0 flex-1">
                <span
                  className={cn(
                    "block truncate font-display text-[22px] leading-tight transition-colors sm:text-[26px]",
                    active ? "text-coral-dark" : "text-navy group-hover:text-coral-dark",
                  )}
                >
                  {track.title}
                </span>
                <span className="block truncate text-sm text-navy/65">{track.by}</span>
              </span>
              <span
                aria-hidden="true"
                className={cn(
                  "inline-flex size-11 shrink-0 items-center justify-center rounded-full transition-colors",
                  active ? "bg-coral text-cream" : "bg-cream-dark text-navy group-hover:bg-navy group-hover:text-cream",
                )}
              >
                {active ? <Pause className="size-4" /> : <Play className="size-4 translate-x-px" />}
              </span>
            </button>
          </li>
        );
      })}
    </ol>
  );
}
