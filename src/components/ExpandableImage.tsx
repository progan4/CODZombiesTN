"use client";

import Image, { type StaticImageData } from "next/image";
import { useState } from "react";

type ExpandableImageProps = {
  src: StaticImageData | string;
  alt: string;
  thumbClassName?: string;
  sizes?: string;
  quality?: number;
  unoptimized?: boolean;
  expandedContainerClassName?: string;
};

export default function ExpandableImage({
  src,
  alt,
  thumbClassName = "w-full rounded-lg object-contain cursor-zoom-in",
  sizes = "(max-width: 1024px) 240px, 320px",
  quality = 95,
  unoptimized = false,
  expandedContainerClassName = "max-h-full max-w-5xl",
}: ExpandableImageProps) {
  const [open, setOpen] = useState(false);

  const isStatic = typeof src !== "string";

  return (
    <>
      <button
        type="button"
        onClick={() => setOpen(true)}
        className="block w-full focus:outline-none"
      >
        {isStatic ? (
          <Image
            src={src as StaticImageData}
            alt={alt}
            className={thumbClassName}
            sizes={sizes}
            quality={quality}
            unoptimized={unoptimized}
          />
        ) : (
          // Fallback for string-based public paths (no width/height required)
          <img src={src as string} alt={alt} className={thumbClassName} />
        )}
      </button>
      {open && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 p-4"
          onClick={() => setOpen(false)}
        >
          <div className={expandedContainerClassName}>
            {isStatic ? (
              <Image
                src={src as StaticImageData}
                alt={alt}
                className="h-full w-full rounded-lg object-contain"
                sizes="100vw"
                quality={quality}
                unoptimized={unoptimized}
              />
            ) : (
              <img
                src={src as string}
                alt={alt}
                className="h-full w-full rounded-lg object-contain"
              />
            )}
          </div>
        </div>
      )}
    </>
  );
}

