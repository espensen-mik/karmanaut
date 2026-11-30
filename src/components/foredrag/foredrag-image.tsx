import Image from "next/image";

import type { ForedragPhoto } from "@/lib/constants/foredrag";
import { cn } from "@/lib/utils/cn";

type ForedragImageProps = {
  photo: ForedragPhoto;
  /** Size and shape of the frame, e.g. "aspect-[4/3]". */
  className?: string;
  sizes: string;
  priority?: boolean;
  /** Use when the photo is decoration next to text that says the same. */
  decorative?: boolean;
};

/** A photo that fills its frame and keeps the people in view when cropped. */
export function ForedragImage({
  photo,
  className,
  sizes,
  priority,
  decorative,
}: ForedragImageProps) {
  return (
    <div className={cn("relative overflow-hidden bg-cream-dark", className)}>
      <Image
        src={photo.src}
        alt={decorative ? "" : photo.alt}
        fill
        sizes={sizes}
        priority={priority}
        className="object-cover"
        style={{ objectPosition: photo.position ?? "50% 50%" }}
      />
    </div>
  );
}
