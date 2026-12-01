import { cn } from "@/lib/utils/cn";

type MuxVideoProps = {
  playbackId: string;
  title: string;
  /** Phone video (9:16) instead of 16:9. */
  portrait?: boolean;
  className?: string;
};

/** A Mux video through Mux's own player page, so no extra package is needed. */
export function MuxVideo({ playbackId, title, portrait, className }: MuxVideoProps) {
  const params = new URLSearchParams({
    "accent-color": "#ea5c5c",
    "metadata-video-title": title,
  });

  return (
    <div
      className={cn(
        "relative overflow-hidden bg-navy-dark",
        portrait ? "aspect-[9/16]" : "aspect-video",
        className,
      )}
    >
      <iframe
        src={`https://player.mux.com/${playbackId}?${params.toString()}`}
        title={title}
        loading="lazy"
        allow="accelerometer; gyroscope; autoplay; encrypted-media; picture-in-picture"
        allowFullScreen
        className="absolute inset-0 size-full border-0"
      />
    </div>
  );
}
