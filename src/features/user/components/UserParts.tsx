import type { ReactNode } from "react";
import { Link } from "react-router-dom";

export function PageHeading({
  eyebrow,
  title,
  description,
}: {
  eyebrow: string;
  title: string;
  description: string;
}) {
  return (
    <header className="mb-7">
      <p className="text-xs font-bold uppercase tracking-[.2em] text-emerald-700">
        {eyebrow}
      </p>
      <h1 className="mt-2 text-3xl font-bold tracking-tight text-slate-950 sm:text-4xl">
        {title}
      </h1>
      <p className="mt-3 max-w-2xl text-sm leading-7 text-slate-600 sm:text-base">
        {description}
      </p>
    </header>
  );
}
export function Panel({
  children,
  className = "",
}: {
  children: ReactNode;
  className?: string;
}) {
  return (
    <section
      className={`min-w-0 rounded-2xl border border-slate-200/80 bg-white p-5 shadow-sm sm:p-6 ${className}`}
    >
      {children}
    </section>
  );
}
export function SectionTitle({
  title,
  href,
  link,
}: {
  title: string;
  href?: string;
  link?: string;
}) {
  return (
    <div className="mb-5 flex flex-wrap items-center justify-between gap-3">
      <h2 className="text-lg font-semibold text-slate-950">{title}</h2>
      {href && (
        <Link
          className="text-sm font-semibold text-emerald-800 underline-offset-4 hover:underline"
          to={href}
        >
          {link ?? "Voir tout"}
        </Link>
      )}
    </div>
  );
}
export function DemoNote({ children }: { children: ReactNode }) {
  return (
    <p className="rounded-xl border border-[var(--heritia-memory-line)] bg-[var(--heritia-memory-wash)] px-4 py-3 text-sm leading-6 text-[var(--heritia-memory-ink)]">
      {children}
    </p>
  );
}
