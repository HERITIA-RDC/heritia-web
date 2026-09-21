import type { ReactNode } from "react";

interface ExplorerSectionProps {
  id: string;
  eyebrow: string;
  title: string;
  description: string;
  children: ReactNode;
  className?: string;
}

export function ExplorerSection({
  id,
  eyebrow,
  title,
  description,
  children,
  className = "",
}: ExplorerSectionProps) {
  return (
    <section id={id} className={`scroll-mt-28 py-16 sm:py-24 ${className}`}>
      <div className="mx-auto w-full max-w-7xl px-5 sm:px-8 lg:px-12">
        <p className="mb-4 text-xs font-bold uppercase tracking-[0.24em] text-emerald-700">
          {eyebrow}
        </p>
        <h2 className="max-w-3xl text-3xl font-bold leading-tight tracking-tight text-slate-900 sm:text-4xl lg:text-5xl">
          {title}
        </h2>
        <p className="mt-5 max-w-2xl text-base leading-8 text-slate-600">
          {description}
        </p>
        <div className="mt-10">{children}</div>
      </div>
    </section>
  );
}

export function TopicButton({
  children,
  onClick,
  light = false,
}: {
  children: ReactNode;
  onClick: () => void;
  light?: boolean;
}) {
  return (
    <button
      type="button"
      onClick={onClick}
      className={`inline-flex min-h-11 items-center justify-center rounded-full border px-5 py-2.5 text-sm font-semibold transition hover:-translate-y-0.5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-500 focus-visible:ring-offset-2 motion-reduce:transform-none ${light ? "border-white/60 bg-white/15 text-white hover:bg-white/25" : "border-emerald-800 bg-emerald-900 text-white hover:bg-emerald-800"}`}
    >
      {children}
      <span aria-hidden="true" className="ml-2">
        ↗
      </span>
    </button>
  );
}
