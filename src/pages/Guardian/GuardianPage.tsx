import { Link } from "react-router-dom";
import { GuardianAvatar } from "@/features/guardian/components/GuardianAvatar";
import { useGuardian } from "@/features/guardian/context/GuardianContext";
import { useNavbar } from "@/shared/components/navigation/Navbar/use-navbar";

export function GuardianPage() {
  const { identity, profile } = useGuardian();
  const { setGuardianOpen } = useNavbar();
  return (
    <section className="mx-auto max-w-3xl px-5 py-16 text-center sm:py-24">
      <GuardianAvatar className="h-24 w-24 shadow-[0_12px_40px_#04785718]" />
      <p className="mt-6 text-xs font-bold uppercase tracking-[.18em] text-emerald-800">
        {profile.name} · À vos côtés
      </p>
      <h1 className="mt-4 text-4xl font-bold tracking-tight text-emerald-950 sm:text-5xl">
        {identity.name}
      </h1>
      <p className="mx-auto mt-6 max-w-xl text-base leading-8 text-slate-600">
        Un même compagnon pour situer vos découvertes, lire les contenus
        disponibles, suivre leurs connexions et retrouver leurs sources.
      </p>
      <button
        onClick={() => setGuardianOpen(true)}
        className="mt-8 rounded-full bg-emerald-900 px-6 py-3 text-sm font-semibold text-white hover:bg-emerald-800"
      >
        Retrouver mon Gardien
      </button>
      <nav
        aria-label="Commencer avec le Gardien"
        className="mt-12 flex flex-wrap justify-center gap-3"
      >
        {[
          { title: "Explorer", href: "/explorer" },
          { title: "Chronologie", href: "/chronologie" },
          { title: "Musée", href: "/musee" },
        ].map((item) => (
          <Link
            key={item.href}
            to={item.href}
            className="rounded-full border border-emerald-200 px-5 py-3 text-sm font-semibold text-emerald-800 hover:bg-emerald-50"
          >
            {item.title} ↗
          </Link>
        ))}
      </nav>
    </section>
  );
}
