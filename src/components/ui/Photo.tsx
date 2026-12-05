import Image from "next/image";
import { IMAGE_CAPTION } from "@/lib/imageCaption";
import { cn } from "@/lib/cn";

/** Foto in Schwarz-Weiß im Rahmen, mit Kennzeichnung als Symbolbild. */
export function Photo({ src, alt, sizes, wide = false, className }: { src: string; alt: string; sizes: string; wide?: boolean; className?: string }) {
  return (
    <figure className={cn("photo", wide && "photo--wide", className)}>
      <div className="photo__frame">
        <Image src={src} alt={alt} fill sizes={sizes} />
      </div>
      <figcaption>{IMAGE_CAPTION}</figcaption>
    </figure>
  );
}
