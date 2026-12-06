import { useState, type ImgHTMLAttributes } from "react";
import { cn } from "@/shared/utils/cn";

type Props = ImgHTMLAttributes<HTMLImageElement> & { src: string; alt: string };

export function SafeImage({ src, alt, className, onError, ...props }: Props) {
  return (
    <SafeImageSource
      key={src}
      src={src}
      alt={alt}
      className={className}
      onError={onError}
      {...props}
    />
  );
}

function SafeImageSource({ src, alt, className, onError, ...props }: Props) {
  const [failed, setFailed] = useState(false);
  if (failed)
    return (
      <div
        role="img"
        aria-label={`${alt} — visuel indisponible`}
        className={cn(
          className,
          "flex items-center justify-center bg-[var(--heritia-blue)] p-4 text-center text-xs font-semibold text-white",
        )}
      >
        Visuel indisponible
      </div>
    );
  return (
    <img
      {...props}
      src={src}
      alt={alt}
      className={className}
      onError={(event) => {
        setFailed(true);
        onError?.(event);
      }}
    />
  );
}
