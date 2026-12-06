import { Link } from "react-router-dom";
import type {
  MuseumCollection,
  MuseumObject,
  MuseumSnapshot,
} from "../types/museum.types";
import { GuardianAvatar } from "@/features/guardian/components/GuardianAvatar";
import { useNavbar } from "@/shared/components/navigation/Navbar/use-navbar";
import { GuardianSources } from "@/features/guardian/components/GuardianContextView";
import { SafeImage } from "@/shared/components/media/SafeImage";

export function MuseumRecord({
  object,
  collection,
  data,
}: {
  object?: MuseumObject;
  collection?: MuseumCollection;
  data: MuseumSnapshot;
}) {
  const { setGuardianOpen } = useNavbar();
  const record = object ?? collection;
  if (!record) return null;
  const objects = collection
    ? data.objects.filter(
        (item) =>
          item.collectionId === collection.id ||
          collection.objectIds.includes(item.id),
      )
    : [];
  return (
    <section className="mx-auto max-w-5xl space-y-8 px-5 py-12 sm:px-8">
      <Link
        to={`/musee/${object ? "objets" : "collections"}`}
        className="text-sm font-semibold text-[var(--heritia-museum-accent)]"
      >
        ← {object ? "Objets" : "Collections"}
      </Link>
      <h1 className="text-3xl font-bold tracking-tight text-[var(--heritia-blue)] sm:text-5xl">
        {record.title}
      </h1>
      {object?.imageUrl && (
        <SafeImage
          src={object.imageUrl}
          alt={object.title}
          className="max-h-96 w-full rounded-2xl object-contain"
        />
      )}
      <p className="max-w-2xl text-base leading-8 text-slate-700">
        {record.description ??
          "La description de cette fiche n’est pas encore disponible."}
      </p>
      {object && (
        <dl className="flex flex-wrap gap-6 text-sm">
          {[
            ["Date", object.date],
            ["Origine", object.origin],
            ["Création", object.creator],
          ]
            .filter(([, value]) => value)
            .map(([label, value]) => (
              <div key={label}>
                <dt className="text-slate-500">{label}</dt>
                <dd className="mt-1 font-semibold text-slate-900">{value}</dd>
              </div>
            ))}
        </dl>
      )}
      <button
        onClick={() => setGuardianOpen(true)}
        className="inline-flex min-h-12 items-center gap-3 rounded-full bg-emerald-900 px-5 py-3 text-sm font-semibold text-white"
      >
        <GuardianAvatar /> Découvrir avec le Gardien
      </button>
      {objects.length > 0 && (
        <section>
          <h2 className="text-xl font-semibold text-[var(--heritia-blue)]">
            Objets de cette collection
          </h2>
          <ul className="mt-4 space-y-3">
            {objects.map((item) => (
              <li key={item.id}>
                <Link
                  to={`/musee/objets/${encodeURIComponent(item.id)}`}
                  className="text-emerald-800 underline"
                >
                  {item.title}
                </Link>
              </li>
            ))}
          </ul>
        </section>
      )}
      <GuardianSources sources={[{ reference: record.source }]} />
    </section>
  );
}
