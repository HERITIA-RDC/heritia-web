import { useEffect, useState, type ChangeEvent, type FormEvent } from "react";
import { useAuth } from "@/shared/auth";
import { Avatar } from "@/shared/components/ui/Avatar";
import { useToast } from "@/shared/components/feedback/Toast/useToast";
import { AUTH_INTERESTS } from "@/features/authentication/data/interests";
import { RDC_PROVINCES } from "@/features/authentication/data/provinces";
import { PageHeading, Panel, SectionTitle } from "../components/UserParts";

export function SettingsPage() {
  const { user, interests, province, profileLabel, updateAccount, updatePreferences, saveAvatar, removeAvatar } = useAuth();
  const toast = useToast();
  const [name, setName] = useState(user?.name ?? "");
  const [profile, setProfile] = useState(profileLabel);
  const [chosenInterests, setChosenInterests] = useState(interests);
  const [chosenProvince, setChosenProvince] = useState(province);
  const [pendingFile, setPendingFile] = useState<File | null>(null);
  const [previewUrl, setPreviewUrl] = useState<string | null>(null);
  const [saving, setSaving] = useState(false);
  useEffect(() => () => { if (previewUrl) URL.revokeObjectURL(previewUrl); }, [previewUrl]);
  function choosePhoto(event: ChangeEvent<HTMLInputElement>) {
    const file = event.target.files?.[0];
    if (!file) return;
    if (!["image/jpeg", "image/png", "image/webp"].includes(file.type)) { toast.error("Format non accepté", "Choisissez une image JPG, PNG ou WebP."); event.target.value = ""; return; }
    if (file.size > 3 * 1024 * 1024) { toast.error("Photo trop volumineuse", "La photo ne doit pas dépasser 3 Mo."); event.target.value = ""; return; }
    setPendingFile(file);
    setPreviewUrl(URL.createObjectURL(file));
  }
  async function deletePhoto() {
    if (pendingFile) { setPendingFile(null); setPreviewUrl(null); return; }
    try { await removeAvatar(); toast.success("Photo supprimée", "L'avatar par défaut est de nouveau affiché."); }
    catch (error) { toast.error("Suppression impossible", error instanceof Error ? error.message : "Réessayez."); }
  }
  async function saveAccount(event: FormEvent) {
    event.preventDefault();
    setSaving(true);
    try {
      if (!name.trim()) throw new Error("Saisissez votre nom.");
      if (pendingFile) await saveAvatar(pendingFile);
      updateAccount({ name, profile });
      setPendingFile(null);
      setPreviewUrl(null);
      toast.success("Profil enregistré", "Votre identité est mise à jour dans HERITIA.");
    }
    catch (error) { toast.error("Enregistrement impossible", error instanceof Error ? error.message : "Réessayez."); }
    finally { setSaving(false); }
  }
  function savePreferences(event: FormEvent) {
    event.preventDefault();
    try { updatePreferences(chosenInterests, chosenProvince); toast.success("Préférences enregistrées", "Vos centres d'intérêt ont été mis à jour sur cet appareil."); }
    catch (error) { toast.error("Enregistrement impossible", error instanceof Error ? error.message : "Réessayez."); }
  }
  return <div className="space-y-6"><PageHeading eyebrow="Votre compte" title="Paramètres" description="Gardez vos informations et vos centres d'intérêt à jour pour personnaliser votre espace HERITIA." />
    <Panel><SectionTitle title="Informations personnelles" /><form onSubmit={saveAccount} className="max-w-xl space-y-5"><div className="flex flex-wrap items-center gap-5 rounded-2xl bg-emerald-50/60 p-4"><Avatar src={previewUrl ?? user?.avatar} name={name || user?.name} size="xl" shape="circle" className="ring-4 ring-white" /><div><p className="text-sm font-semibold text-slate-900">Photo de profil</p><p className="mt-1 text-xs text-slate-600">JPG, PNG ou WebP · 3 Mo maximum · cadrage carré</p><div className="mt-3 flex flex-wrap gap-2"><label className="cursor-pointer rounded-full border border-emerald-700 px-4 py-2 text-xs font-semibold text-emerald-900 hover:bg-emerald-100">{user?.avatar || pendingFile ? "Remplacer la photo" : "Ajouter une photo"}<input type="file" accept="image/jpeg,image/png,image/webp" onChange={choosePhoto} className="sr-only" aria-label="Choisir une photo de profil" /></label>{(user?.avatar || pendingFile) && <button type="button" onClick={deletePhoto} className="rounded-full px-4 py-2 text-xs font-semibold text-red-700 hover:bg-red-50">Supprimer la photo</button>}</div>{pendingFile && <p className="mt-2 text-xs font-medium text-emerald-800">Aperçu prêt. Enregistrez le profil pour appliquer la photo.</p>}</div></div><label className="block text-sm font-medium text-slate-700">Prénom et nom<input required value={name} onChange={event => setName(event.target.value)} className="mt-2 w-full rounded-xl border border-slate-300 bg-white px-4 py-3 text-slate-900 focus:border-emerald-600 focus:outline-none" /></label><label className="block text-sm font-medium text-slate-700">Adresse e-mail<input value={user?.email ?? ""} readOnly className="mt-2 w-full rounded-xl border border-slate-200 bg-slate-50 px-4 py-3 text-slate-600" /></label><p className="text-xs text-slate-500">L'adresse e-mail est liée à votre connexion actuelle et ne peut pas être modifiée ici.</p><label className="block text-sm font-medium text-slate-700">Profil ou activité<input value={profile} onChange={event => setProfile(event.target.value)} placeholder="Ex. Étudiant, chercheuse, passionné d'histoire" className="mt-2 w-full rounded-xl border border-slate-300 px-4 py-3 text-slate-900 focus:border-emerald-600 focus:outline-none" /></label><button disabled={saving} className="rounded-full bg-emerald-800 px-5 py-3 text-sm font-semibold text-white hover:bg-emerald-900 disabled:opacity-60">{saving ? "Enregistrement…" : "Enregistrer le profil"}</button></form></Panel>
    <Panel><SectionTitle title="Centres d'intérêt" /><form onSubmit={savePreferences}><fieldset><legend className="mb-4 text-sm text-slate-600">Choisissez les thèmes qui guideront vos prochaines découvertes.</legend><div className="grid gap-3 sm:grid-cols-2">{AUTH_INTERESTS.map(item => <label key={item.id} className="flex cursor-pointer items-start gap-3 rounded-xl border border-slate-200 p-4 hover:border-emerald-300"><input type="checkbox" checked={chosenInterests.includes(item.id)} onChange={() => setChosenInterests(current => current.includes(item.id) ? current.filter(id => id !== item.id) : [...current, item.id])} className="mt-1 accent-emerald-700" /><span><strong className="block text-sm text-slate-900">{item.label}</strong><span className="mt-1 block text-xs leading-5 text-slate-600">{item.description}</span></span></label>)}</div></fieldset><label className="mt-6 block max-w-sm text-sm font-medium text-slate-700">Province de référence<select value={chosenProvince} onChange={event => setChosenProvince(event.target.value)} className="mt-2 w-full rounded-xl border border-slate-300 bg-white px-4 py-3 text-slate-900"><option value="">Aucune sélection</option>{RDC_PROVINCES.map(item => <option key={item.id} value={item.id}>{item.name}</option>)}</select></label><button className="mt-6 rounded-full bg-emerald-800 px-5 py-3 text-sm font-semibold text-white hover:bg-emerald-900">Enregistrer les préférences</button></form></Panel>
    <Panel><SectionTitle title="Sécurité et confidentialité" /><p className="max-w-2xl text-sm leading-7 text-slate-600">Votre session est conservée sur cet appareil. La modification du mot de passe, les notifications et la synchronisation entre appareils nécessitent un service de compte qui n'est pas encore disponible.</p></Panel>
  </div>;
}
