/* eslint-disable @next/next/no-img-element */
import { useState } from "react";
import { cn } from "@/lib/utils";

const circle =
  "size-8 md:size-10 p-1 border rounded-full shadow ring-2 ring-border flex-none";

/**
 * Institution logo. Falls back to a neutral circle with short text
 * (e.g. the institution's initials) when there is no image or it fails to load.
 */
export function InstitutionLogo({
  src,
  text,
  alt,
  className,
}: {
  src?: string;
  text?: string;
  alt: string;
  className?: string;
}) {
  const [imageError, setImageError] = useState(false);

  if (!src || imageError) {
    return (
      <div
        className={cn(circle, "bg-muted flex items-center justify-center", className)}
        aria-hidden
      >
        {text && (
          <span className="text-[9px] md:text-[10px] font-semibold tracking-tight text-muted-foreground">
            {text}
          </span>
        )}
      </div>
    );
  }

  return (
    <img
      src={src}
      alt={alt}
      className={cn(circle, "overflow-hidden object-contain", className)}
      onError={() => setImageError(true)}
    />
  );
}
