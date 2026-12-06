import { useGuardian } from "@/features/guardian/context/GuardianContext";
import { useState } from "react";
import { RDC_PROVINCES } from "@/features/authentication/data/provinces";
import geographyImage from "@/assets/images/geographie.jpg";
import { ExplorerSection, TopicButton } from "../../components/ExplorerSection";

export function TerritoriesSection({
  onSelect,
  active = false,
}: {
  onSelect: (id: string) => void;
  active?: boolean;
}) {
  const { setActive } = useGuardian();
  const [provinceId, setProvinceId] = useState(RDC_PROVINCES[0]?.id ?? "");
  const province = RDC_PROVINCES.find((item) => item.id === provinceId);

  return (
    <ExplorerSection
      id="territoires"
      eyebrow="05 — Lieux & paysages"
      title="Situer les récits"
      description="Parcourez les provinces. Les fiches locales et la carte documentée rejoindront cet espace au fur et à mesure de leur validation."
      className="bg-[var(--heritia-green-wash)]"
    >
      <div className="grid gap-8 rounded-[2rem] border border-emerald-900/10 bg-white p-6 sm:p-10 lg:grid-cols-[0.8fr_1.2fr] lg:gap-14">
        <div>
          <label
            htmlFor="explorer-province"
            className="mb-3 block text-sm font-semibold text-emerald-900"
          >
            Choisir une province
          </label>
          <select
            id="explorer-province"
            value={provinceId}
            onChange={(event) => {
              const selected = RDC_PROVINCES.find(
                (item) => item.id === event.target.value,
              );
              setProvinceId(event.target.value);
              if (active && selected)
                setActive((current) =>
                  current?.currentModule === "Explorer"
                    ? {
                        ...current,
                        currentTerritory: {
                          id: selected.id,
                          title: selected.name,
                        },
                      }
                    : current,
                );
            }}
            className="min-h-12 w-full rounded-xl border border-slate-300 bg-white px-4 text-slate-900 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-600"
          >
            {RDC_PROVINCES.map((item) => (
              <option key={item.id} value={item.id}>
                {item.name}
              </option>
            ))}
          </select>
          <p className="mt-4 text-sm leading-6 text-slate-600">
            Sélection locale pour préparer la future exploration géographique.
          </p>
          <img
            src={geographyImage}
            loading="lazy"
            decoding="async"
            alt="Paysage montagneux sous un ciel nuageux"
            className="mt-6 h-52 w-full rounded-2xl object-cover object-center sm:h-60"
          />
        </div>
        <div className="flex min-h-64 flex-col justify-between rounded-3xl bg-[var(--heritia-surface)] p-7 text-[var(--heritia-blue)] sm:p-9">
          <span className="text-xs font-bold uppercase tracking-[0.2em] text-emerald-800">
            Province sélectionnée
          </span>
          <div>
            <h3 className="text-4xl font-bold tracking-tight">
              {province?.name}
            </h3>
            <p className="mt-3 max-w-lg leading-7 text-slate-600">
              Les récits, lieux et références liés à cette province seront
              présentés ici après documentation.
            </p>
          </div>
          {!active && (
            <div className="mt-7">
              <TopicButton onClick={() => onSelect("geography")}>
                Explorer la géographie
              </TopicButton>
            </div>
          )}
        </div>
      </div>
    </ExplorerSection>
  );
}
