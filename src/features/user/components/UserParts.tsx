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
      <p className="inline-flex items-center rounded-full border border-[var(--heritia-green-line)] bg-[var(--heritia-green-soft)] px-3 py-1 text-xs font-medium text-[var(--heritia-green-ink)]">
        {eyebrow}
      </p>
      <h1 className="mt-4 text-3xl font-semibold tracking-tight text-[var(--heritia-blue)] sm:text-4xl">
        {title}
      </h1>
      <p className="mt-2 max-w-3xl text-sm leading-7 text-[var(--heritia-blue-soft)] sm:text-base">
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
      className={`min-w-0 rounded-[24px] border border-[var(--heritia-blue-line)] bg-white p-5 sm:p-6 ${className}`}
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
      <h2 className="text-lg font-semibold text-[var(--heritia-blue)]">{title}</h2>
      {href && (
        <Link
          className="text-sm font-semibold text-[var(--heritia-green)] underline-offset-4 hover:underline"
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
