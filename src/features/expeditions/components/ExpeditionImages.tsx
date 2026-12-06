import { useEffect, useState } from "react";
import { Map } from "lucide-react";
import { SafeImage } from "@/shared/components/media/SafeImage";

export function ExpeditionImages({ images, alt, className }: { images: readonly string[]; alt: string; className: string }) {
  const [index, setIndex] = useState(0);
  const available = images.filter(Boolean);
  useEffect(() => {
    if (available.length < 2 || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const timer = window.setInterval(() => setIndex((current) => (current + 1) % available.length), 30_000);
    return () => window.clearInterval(timer);
  }, [available.length]);
  return <div className={`relative ${className}`}>
    {available.length
      ? <SafeImage src={available[index % available.length]!} alt={alt} className="h-full w-full animate-in fade-in duration-700 object-cover" />
      : <div className="grid h-full min-h-56 place-items-center bg-[var(--heritia-blue)] text-emerald-100"><Map className="h-10 w-10" aria-hidden="true" /></div>}
    {available.length > 1 ? <span className="absolute right-3 bottom-3 rounded-full bg-black/60 px-2 py-1 text-xs text-white">{(index % available.length) + 1}/{available.length}</span> : null}
  </div>;
}
