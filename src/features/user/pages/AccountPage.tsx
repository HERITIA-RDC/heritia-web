import { useEffect, useState, type ChangeEvent, type FormEvent } from "react";
import { Link } from "react-router-dom";
import { Camera, Trash2 } from "lucide-react";
import { useAuth } from "@/shared/auth";
import { playerApi, playerMediaUrl, type PlayerPersonalProfile } from "@/shared/auth/player-api";
import { Avatar } from "@/shared/components/ui/Avatar";
import { PageHeading, Panel } from "../components/UserParts";

export function AccountPage() {
  const { user, playerOverview, updateAccount, saveAvatar, removeAvatar } = useAuth();
  const [profile, setProfile] = useState<PlayerPersonalProfile | null>(null);
  const [name, setName] = useState(user?.name ?? "");
  const [bio, setBio] = useState("");
  const [country, setCountry] = useState("");
  const [photo, setPhoto] = useState<File | null>(null);
  const [preview, setPreview] = useState<string | null>(null);
  const [loading, setLoading] = useState(true);
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");
  const [notice, setNotice] = useState("");

  useEffect(() => {
    let active = true;
    void playerApi.getPersonalProfile().then((result) => {
      if (!active) return;
      setProfile(result);
      setName((current) => result.displayName || current);
      setBio(result.bio || "");
      setCountry(result.country || "");
    }).catch((cause) => {
      if (active) setError(cause instanceof Error ? cause.message : "Profil indisponible.");
    }).finally(() => {
      if (active) setLoading(false);
    });
    return () => { active = false; };
  }, [user?.id]);

  useEffect(() => () => { if (preview) URL.revokeObjectURL(preview); }, [preview]);

  function choosePhoto(event: ChangeEvent<HTMLInputElement>) {
    const file = event.target.files?.[0];
    event.target.value = "";
    if (!file) return;
    if (!["image/jpeg", "image/png", "image/webp"].includes(file.type) || file.size > 3 * 1024 * 1024) {
      setError("Choisissez une photo JPG, PNG ou WebP de 3 Mo maximum.");
      return;
    }
    setPhoto(file);
    setPreview(URL.createObjectURL(file));
    setError("");
    setNotice("");
  }

  async function save(event: FormEvent) {
    event.preventDefault();
    if (!name.trim()) { setError("Saisissez votre nom."); return; }
    setBusy(true);
    setError("");
    setNotice("");
    try {
      await updateAccount({ name: name.trim() });
      const updated = await playerApi.updatePersonalProfile({ bio: bio.trim() || null, country: country.trim() || null });
      if (photo) {
        await saveAvatar(photo);
        setPhoto(null);
        setPreview(null);
      }
      setProfile(updated);
      setNotice("Profil enregistré dans votre compte HERITIA.");
    } catch (cause) {
      setError(cause instanceof Error ? cause.message : "Enregistrement impossible.");
    } finally {
      setBusy(false);
    }
  }

  async function deletePhoto() {
    if (photo) { setPhoto(null); setPreview(null); return; }
    setBusy(true);
    setError("");
    try {
      await removeAvatar();
      setProfile((current) => current ? { ...current, photoUrl: null } : current);
      setNotice("Photo supprimée de votre compte.");
    } catch (cause) {
      setError(cause instanceof Error ? cause.message : "Suppression impossible.");
    } finally {
      setBusy(false);
    }
  }

  const institution = playerOverview?.affiliation.institution;
  const institutionName = institution?.name ?? playerOverview?.affiliation.declaredInstitutionName;
  const affiliationStatus = {
    NONE: "Aucun rattachement", DECLARED: "Déclaré", VERIFIED: "Vérifié", REVOKED: "Révoqué",
  }[playerOverview?.affiliation.status ?? "NONE"];

  return <div className="space-y-6">
    <PageHeading eyebrow="Votre identité" title="Mon profil" description="Vos informations personnelles et institutionnelles, enregistrées dans HERITIA." />
    <div className="grid gap-5 xl:grid-cols-[minmax(0,1fr)_minmax(280px,.55fr)]">
      <Panel>
        <h2 className="text-lg font-semibold">Informations personnelles</h2>
        {loading ? <p role="status" className="mt-4 text-sm">Chargement du profil…</p> : <form onSubmit={(event) => void save(event)} className="mt-5 space-y-5">
          <div className="flex flex-wrap items-center gap-5 rounded-2xl border border-[var(--heritia-blue-line)] bg-[var(--heritia-surface)] p-4">
            <Avatar src={preview ?? user?.avatar ?? playerMediaUrl(profile?.photoUrl)} name={name} alt={`Photo de profil de ${name}`} size="xl" shape="square" className="!size-28 !overflow-hidden !rounded-xl" />
            <div className="space-y-2">
              <p className="text-sm font-semibold">Photo de profil</p>
              <p className="text-xs text-[var(--heritia-blue-soft)]">JPG, PNG ou WebP · 3 Mo maximum</p>
              <div className="flex flex-wrap gap-2">
                <label className="inline-flex min-h-10 cursor-pointer items-center gap-2 rounded-lg border border-[var(--heritia-blue-line)] bg-white px-3 text-xs font-semibold focus-within:outline-2 focus-within:outline-offset-2 focus-within:outline-[var(--heritia-green)]"><Camera className="size-4" />{profile?.photoUrl || photo ? "Remplacer" : "Ajouter"}<input type="file" accept="image/jpeg,image/png,image/webp" onChange={choosePhoto} className="sr-only" aria-label="Choisir une photo de profil" /></label>
                {(profile?.photoUrl || photo || user?.avatar) && <button type="button" disabled={busy} onClick={() => void deletePhoto()} className="inline-flex min-h-10 items-center gap-2 rounded-lg px-3 text-xs font-semibold text-red-700 disabled:opacity-50"><Trash2 className="size-4" />Supprimer</button>}
              </div>
              {photo && <p className="text-xs text-[var(--heritia-green-ink)]">Aperçu prêt · confirmez avec « Enregistrer ».</p>}
            </div>
          </div>
          <div className="grid gap-4 sm:grid-cols-2">
            <label className="text-sm font-medium">Nom affiché<input required value={name} onChange={(event) => setName(event.target.value)} className="mt-2 min-h-11 w-full rounded-xl border border-[var(--heritia-blue-line)] bg-white px-3" /></label>
            <label className="text-sm font-medium">Adresse e-mail<input readOnly value={user?.email ?? ""} className="mt-2 min-h-11 w-full rounded-xl border border-[var(--heritia-blue-line)] bg-slate-50 px-3 text-[var(--heritia-blue-soft)]" /></label>
            <label className="text-sm font-medium">Pays<input value={country} onChange={(event) => setCountry(event.target.value)} className="mt-2 min-h-11 w-full rounded-xl border border-[var(--heritia-blue-line)] bg-white px-3" /></label>
            <div className="text-sm"><p className="font-medium">Identité enregistrée</p><p className="mt-2 text-[var(--heritia-blue-soft)]">{[profile?.firstName, profile?.lastName].filter(Boolean).join(" ") || "Non renseignée"}</p></div>
          </div>
          <label className="block text-sm font-medium">Présentation<textarea value={bio} onChange={(event) => setBio(event.target.value)} rows={3} className="mt-2 w-full rounded-xl border border-[var(--heritia-blue-line)] bg-white px-3 py-2" /></label>
          {error && <p role="alert" className="text-sm text-red-700">{error}</p>}
          {notice && <p role="status" className="text-sm text-[var(--heritia-green-ink)]">{notice}</p>}
          <button disabled={busy} className="min-h-11 rounded-xl bg-[var(--heritia-green)] px-5 text-sm font-semibold text-white disabled:opacity-50">{busy ? "Enregistrement…" : "Enregistrer les modifications"}</button>
        </form>}
      </Panel>
      <div className="space-y-5">
        <Panel><h2 className="text-lg font-semibold">Compte joueur</h2><dl className="mt-4 space-y-3 text-sm"><div className="flex justify-between gap-3"><dt className="text-[var(--heritia-blue-soft)]">Type de compte</dt><dd>{user?.role ?? "—"}</dd></div><div className="flex justify-between gap-3"><dt className="text-[var(--heritia-blue-soft)]">Statut</dt><dd>{user?.accountStatus === "ACTIVE" ? "Actif" : user?.accountStatus ?? "—"}</dd></div></dl></Panel>
        {institutionName && <Panel><h2 className="text-lg font-semibold">Établissement</h2><p className="mt-3 font-medium">{institutionName}</p><p className="mt-1 text-sm text-[var(--heritia-blue-soft)]">{institution?.type === "UNIVERSITY" ? "Université" : "Établissement"} · {affiliationStatus}</p>{(institution?.city || playerOverview?.affiliation.declaredInstitutionCity) && <p className="mt-1 text-sm text-[var(--heritia-blue-soft)]">{institution?.city ?? playerOverview?.affiliation.declaredInstitutionCity}{institution?.country ? ` · ${institution.country}` : ""}</p>}<Link to="/profile/institution" className="mt-4 inline-flex min-h-10 items-center text-sm font-semibold text-[var(--heritia-green)]">Voir mon rattachement</Link></Panel>}
        <Panel><h2 className="text-lg font-semibold">Autres informations</h2><p className="mt-2 text-sm text-[var(--heritia-blue-soft)]">Gérez votre profil académique ou professionnel et vos préférences.</p><Link to="/profile/settings" className="mt-4 inline-flex min-h-10 items-center text-sm font-semibold text-[var(--heritia-green)]">Ouvrir les paramètres</Link></Panel>
      </div>
    </div>
  </div>;
}
