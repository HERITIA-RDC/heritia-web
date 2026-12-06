import { GuardianSettings } from "@/features/guardian/components/GuardianSettings";
import { useEffect, useState, type ChangeEvent, type FormEvent } from "react";
import {
  Bell,
  Cloud,
  Compass,
  KeyRound,
  MapPin,
  ShieldCheck,
  Sparkles,
  UserRound,
} from "lucide-react";
import { useAuth } from "@/shared/auth";
import { Avatar } from "@/shared/components/ui/Avatar";
import { useToast } from "@/shared/components/feedback/Toast/useToast";
import { ConfirmDialog } from "@/shared/components/feedback/ConfirmDialog";
import {
  PLAYER_PROFILE_OPTIONS,
  ProfileDetailsModal,
  isUserProfileType,
  type UserProfileType,
} from "@/shared/profile";
import { AUTH_INTERESTS } from "@/features/authentication/data/interests";
import { RDC_PROVINCES } from "@/features/authentication/data/provinces";
import { InstitutionAffiliationCard } from "../components/settings/InstitutionAffiliationCard";
import { usePlayerCommunications } from "../communications/PlayerCommunicationsContext";
import { PageHeading, Panel, SectionTitle } from "../components/UserParts";

const fieldClassName =
  "mt-2 w-full rounded-xl border border-slate-300 bg-white px-4 py-3 text-slate-900 outline-none transition focus:border-emerald-700 focus:ring-4 focus:ring-emerald-700/10";

export function SettingsPage() {
  const {
    user,
    interests,
    province,
    profileType,
    profileDetails,
    updateAccount,
    updateProfileDetails,
    updatePreferences,
    saveAvatar,
    removeAvatar,
  } = useAuth();
  const {
    notificationSoundEnabled,
    setNotificationSoundEnabled,
  } = usePlayerCommunications();
  const toast = useToast();
  const baseName = user?.name ?? "";
  const [nameEdit, setNameEdit] = useState<{ source: string; value: string } | null>(null);
  const name = nameEdit?.source === baseName ? nameEdit.value : baseName;
  const setName = (value: string) => setNameEdit({ source: baseName, value });
  const baseProfileType = profileDetails?.type ?? profileType ?? "";
  const [profileTypeEdit, setProfileTypeEdit] = useState<{
    source: UserProfileType | "";
    value: UserProfileType | "";
  } | null>(null);
  const selectedProfileType = profileTypeEdit?.source === baseProfileType
    ? profileTypeEdit.value
    : baseProfileType;
  const setSelectedProfileType = (value: UserProfileType | "") =>
    setProfileTypeEdit({ source: baseProfileType, value });
  const [profileModalOpen, setProfileModalOpen] = useState(false);
  const [profileChangeOpen, setProfileChangeOpen] = useState(false);
  const [pendingProfileType, setPendingProfileType] = useState<UserProfileType>();
  const [interestsEdit, setInterestsEdit] = useState<{
    source: string[];
    value: string[];
  } | null>(null);
  const chosenInterests = interestsEdit?.source === interests
    ? interestsEdit.value
    : interests;
  const [provinceEdit, setProvinceEdit] = useState<{ source: string; value: string } | null>(null);
  const chosenProvince = provinceEdit?.source === province ? provinceEdit.value : province;
  const setChosenProvince = (value: string) => setProvinceEdit({ source: province, value });
  const [pendingFile, setPendingFile] = useState<File | null>(null);
  const [previewUrl, setPreviewUrl] = useState<string | null>(null);
  const [saving, setSaving] = useState(false);

  useEffect(
    () => () => {
      if (previewUrl) URL.revokeObjectURL(previewUrl);
    },
    [previewUrl],
  );

  function choosePhoto(event: ChangeEvent<HTMLInputElement>) {
    const file = event.target.files?.[0];
    if (!file) return;
    if (!["image/jpeg", "image/png", "image/webp"].includes(file.type)) {
      toast.error(
        "Format non accepté",
        "Choisissez une image JPG, PNG ou WebP.",
      );
      event.target.value = "";
      return;
    }
    if (file.size > 3 * 1024 * 1024) {
      toast.error(
        "Photo trop volumineuse",
        "La photo ne doit pas dépasser 3 Mo.",
      );
      event.target.value = "";
      return;
    }
    setPendingFile(file);
    setPreviewUrl(URL.createObjectURL(file));
  }

  async function deletePhoto() {
    if (pendingFile) {
      setPendingFile(null);
      setPreviewUrl(null);
      return;
    }
    try {
      await removeAvatar();
      toast.success(
        "Photo supprimée",
        "L'avatar par défaut est de nouveau affiché.",
      );
    } catch (error) {
      toast.error(
        "Suppression impossible",
        error instanceof Error ? error.message : "Réessayez.",
      );
    }
  }

  async function saveAccount(event: FormEvent) {
    event.preventDefault();
    setSaving(true);
    try {
      if (!name.trim()) throw new Error("Saisissez votre nom.");
      if (pendingFile) await saveAvatar(pendingFile);
      await updateAccount({ name });
      setPendingFile(null);
      setPreviewUrl(null);
      toast.success(
        "Profil enregistré",
        "Votre identité est mise à jour dans HERITIA.",
      );
    } catch (error) {
      toast.error(
        "Enregistrement impossible",
        error instanceof Error ? error.message : "Réessayez.",
      );
    } finally {
      setSaving(false);
    }
  }

  function chooseProfile(value: string) {
    if (!isUserProfileType(value)) return;
    if (profileDetails && profileDetails.type !== value) {
      setPendingProfileType(value);
      setProfileChangeOpen(true);
      return;
    }
    setSelectedProfileType(value);
    setProfileModalOpen(true);
  }

  function savePreferences(event: FormEvent) {
    event.preventDefault();
    try {
      updatePreferences(chosenInterests, chosenProvince);
      toast.success(
        "Préférences enregistrées",
        "Vos centres d'intérêt ont été mis à jour sur cet appareil.",
      );
    } catch (error) {
      toast.error(
        "Enregistrement impossible",
        error instanceof Error ? error.message : "Réessayez.",
      );
    }
  }

  return (
    <div className="space-y-6">
      <PageHeading
        eyebrow="Votre compte"
        title="Paramètres"
        description="Gardez vos informations et vos centres d'intérêt à jour pour personnaliser votre espace HERITIA."
      />

      <InstitutionAffiliationCard />

      <Panel>
        <GuardianSettings />
      </Panel>

      <Panel className="overflow-hidden p-0">
        <div className="border-b border-slate-200 bg-gradient-to-r from-emerald-950 to-emerald-800 px-5 py-6 text-white sm:px-7">
          <div className="flex items-start gap-4">
            <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl bg-white/15">
              <UserRound className="h-5 w-5" aria-hidden="true" />
            </span>
            <div>
              <h2 className="text-xl font-semibold">Identité et profil</h2>
              <p className="mt-1 text-sm leading-6 text-emerald-50/85">
                Les informations visibles dans votre espace personnel.
              </p>
            </div>
          </div>
        </div>
        <form
          onSubmit={saveAccount}
          className="grid gap-8 p-5 sm:p-7 lg:grid-cols-[280px_minmax(0,1fr)]"
        >
          <div className="rounded-2xl border border-emerald-100 bg-emerald-50/60 p-5">
            <div className="flex flex-col items-center text-center">
              <Avatar
                src={previewUrl ?? user?.avatar}
                name={name || user?.name}
                size="xl"
                shape="circle"
              />
              <p className="mt-4 text-sm font-semibold text-[var(--heritia-blue)]">
                Photo de profil
              </p>
              <p className="mt-1 text-xs leading-5 text-slate-600">
                JPG, PNG ou WebP · 3 Mo maximum · cadrage carré
              </p>
              <div className="mt-4 flex flex-wrap justify-center gap-2">
                <label className="cursor-pointer rounded-full border border-emerald-700 bg-white px-4 py-2 text-xs font-semibold text-emerald-900 transition hover:bg-emerald-100">
                  {user?.avatar || pendingFile
                    ? "Remplacer la photo"
                    : "Ajouter une photo"}
                  <input
                    type="file"
                    accept="image/jpeg,image/png,image/webp"
                    onChange={choosePhoto}
                    className="sr-only"
                    aria-label="Choisir une photo de profil"
                  />
                </label>
                {(user?.avatar || pendingFile) && (
                  <button
                    type="button"
                    onClick={deletePhoto}
                    className="rounded-full px-4 py-2 text-xs font-semibold text-red-700 transition hover:bg-red-50"
                  >
                    Supprimer
                  </button>
                )}
              </div>
              {pendingFile && (
                <p className="mt-3 text-xs font-medium leading-5 text-emerald-800">
                  Aperçu prêt. Enregistrez le profil pour appliquer la photo.
                </p>
              )}
            </div>
          </div>
          <div className="space-y-5">
            <label className="block text-sm font-medium text-slate-700">
              Prénom et nom
              <input
                required
                value={name}
                onChange={(event) => setName(event.target.value)}
                className={fieldClassName}
              />
            </label>
            <label className="block text-sm font-medium text-slate-700">
              Adresse e-mail
              <input
                value={user?.email ?? ""}
                readOnly
                className={`${fieldClassName} border-slate-200 bg-slate-50 text-slate-600 focus:border-slate-200 focus:ring-0`}
              />
            </label>
            <p className="-mt-3 text-xs leading-5 text-slate-500">
              L'adresse e-mail est liée à votre connexion actuelle et ne peut
              pas être modifiée ici.
            </p>
            <button
              disabled={saving}
              className="rounded-full bg-emerald-800 px-5 py-3 text-sm font-semibold text-white transition hover:bg-emerald-900 disabled:opacity-60"
            >
              {saving ? "Enregistrement…" : "Enregistrer le profil"}
            </button>
          </div>
        </form>
      </Panel>

      <Panel>
        <div className="flex flex-col gap-5 sm:flex-row sm:items-end sm:justify-between">
          <div className="min-w-0 flex-1">
            <SectionTitle title="Informations académiques ou professionnelles" />
            <p className="-mt-2 text-sm leading-6 text-slate-600">
              Ces données structurent votre profil. Les justificatifs restent
              privés et leur ajout ne vaut pas vérification.
            </p>
            <label className="mt-5 block max-w-md text-sm font-medium text-slate-700">
              Type de profil
              <select
                value={selectedProfileType}
                onChange={(event) => chooseProfile(event.target.value)}
                className={fieldClassName}
              >
                <option value="">Sélectionnez un profil</option>
                {PLAYER_PROFILE_OPTIONS.map((option) => (
                  <option key={option.value} value={option.value}>
                    {option.label}
                  </option>
                ))}
              </select>
            </label>
          </div>
          {selectedProfileType && (
            <button
              type="button"
              onClick={() => setProfileModalOpen(true)}
              className="rounded-full border border-emerald-800 px-5 py-3 text-sm font-semibold text-emerald-900 transition hover:bg-emerald-50"
            >
              {profileDetails ? "Modifier les informations" : "Compléter le profil"}
            </button>
          )}
        </div>
      </Panel>

      <Panel>
        <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          <div className="flex items-start gap-4">
            <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl bg-emerald-50 text-emerald-800">
              <Bell className="h-5 w-5" aria-hidden="true" />
            </span>
            <div>
              <SectionTitle title="Notifications du compte" />
              <p className="-mt-2 text-sm leading-6 text-slate-600">
                Recevez un signal sonore lorsqu'une nouvelle notification
                institutionnelle arrive pendant votre session.
              </p>
            </div>
          </div>
          <label className="flex min-h-11 cursor-pointer items-center gap-3 rounded-xl border border-slate-200 bg-white px-4 text-sm font-semibold text-slate-700">
            <input
              type="checkbox"
              checked={notificationSoundEnabled}
              onChange={(event) => setNotificationSoundEnabled(event.target.checked)}
              className="h-4 w-4 accent-emerald-700"
            />
            Son {notificationSoundEnabled ? "activé" : "désactivé"}
          </label>
        </div>
      </Panel>

      <Panel>
        <div className="flex items-start gap-4">
          <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl bg-[var(--heritia-memory-wash)] text-[var(--heritia-memory-ink)]">
            <Compass className="h-5 w-5" aria-hidden="true" />
          </span>
          <div>
            <SectionTitle title="Préférences de découverte" />
            <p className="-mt-2 text-sm leading-6 text-slate-600">
              Ajustez les thèmes et le territoire qui guideront vos prochaines
              découvertes.
            </p>
          </div>
        </div>
        <form onSubmit={savePreferences} className="mt-6">
          <fieldset>
            <legend className="mb-4 flex items-center gap-2 text-sm font-semibold text-slate-800">
              <Sparkles
                className="h-4 w-4 text-emerald-700"
                aria-hidden="true"
              />
              Centres d'intérêt
            </legend>
            <div className="grid gap-3 sm:grid-cols-2">
              {AUTH_INTERESTS.map((item) => {
                const selected = chosenInterests.includes(item.id);
                return (
                  <label
                    key={item.id}
                    className={`flex cursor-pointer items-start gap-3 rounded-2xl border p-4 transition ${selected ? "border-emerald-400 bg-emerald-50/70 shadow-sm" : "border-slate-200 hover:border-emerald-300"}`}
                  >
                    <input
                      type="checkbox"
                      checked={selected}
                      onChange={() =>
                        setInterestsEdit({
                          source: interests,
                          value: chosenInterests.includes(item.id)
                            ? chosenInterests.filter((id) => id !== item.id)
                            : [...chosenInterests, item.id],
                        })
                      }
                      className="mt-1 accent-emerald-700"
                    />
                    <span>
                      <strong className="block text-sm text-[var(--heritia-blue)]">
                        {item.label}
                      </strong>
                      <span className="mt-1 block text-xs leading-5 text-slate-600">
                        {item.description}
                      </span>
                    </span>
                  </label>
                );
              })}
            </div>
          </fieldset>
          <label className="mt-6 block max-w-sm text-sm font-medium text-slate-700">
            <span className="flex items-center gap-2">
              <MapPin className="h-4 w-4 text-emerald-700" aria-hidden="true" />
              Province de référence
            </span>
            <select
              value={chosenProvince}
              onChange={(event) => setChosenProvince(event.target.value)}
              className={fieldClassName}
            >
              <option value="">Aucune sélection</option>
              {RDC_PROVINCES.map((item) => (
                <option key={item.id} value={item.id}>
                  {item.name}
                </option>
              ))}
            </select>
          </label>
          <button className="mt-6 rounded-full bg-emerald-800 px-5 py-3 text-sm font-semibold text-white transition hover:bg-emerald-900">
            Enregistrer les préférences
          </button>
        </form>
      </Panel>

      <Panel>
        <div className="flex items-start gap-4">
          <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl bg-slate-100 text-slate-700">
            <ShieldCheck className="h-5 w-5" aria-hidden="true" />
          </span>
          <div>
            <SectionTitle title="Sécurité et services" />
            <p className="-mt-2 text-sm leading-6 text-slate-600">
              Votre session actuelle reste conservée sur cet appareil.
            </p>
          </div>
        </div>
        <div className="mt-6 divide-y divide-slate-200 rounded-2xl border border-slate-200">
          {[
            {
              icon: KeyRound,
              title: "Mot de passe",
              description: "Modifier les informations de connexion du compte.",
            },
            {
              icon: Cloud,
              title: "Synchronisation",
              description: "Retrouver votre parcours sur plusieurs appareils.",
            },
          ].map((item) => {
            const Icon = item.icon;
            return (
              <div
                key={item.title}
                className="flex flex-col gap-3 p-4 sm:flex-row sm:items-center sm:justify-between sm:gap-5"
              >
                <div className="flex min-w-0 items-start gap-3">
                  <span className="mt-0.5 flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-slate-100 text-slate-700">
                    <Icon className="h-4 w-4" aria-hidden="true" />
                  </span>
                  <div>
                    <h3 className="text-sm font-semibold text-[var(--heritia-blue)]">
                      {item.title}
                    </h3>
                    <p className="mt-1 text-xs leading-5 text-slate-600">
                      {item.description}
                    </p>
                  </div>
                </div>
                <span className="w-fit shrink-0 rounded-full border border-[var(--heritia-memory-line)] bg-[var(--heritia-memory-wash)] px-3 py-1 text-[10px] font-bold uppercase tracking-[.1em] text-[var(--heritia-memory-ink)]">
                  En développement
                </span>
              </div>
            );
          })}
        </div>
      </Panel>

      {selectedProfileType && (
        <ProfileDetailsModal
          key={selectedProfileType}
          open={profileModalOpen}
          profileType={selectedProfileType}
          initialValue={
            profileDetails?.type === selectedProfileType
              ? profileDetails
              : undefined
          }
          onOpenChange={setProfileModalOpen}
          onConfirm={(draft) => {
            updateProfileDetails(draft.details);
            toast.success(
              "Informations du profil enregistrées",
              "Ces détails sont conservés sur cet appareil.",
            );
          }}
        />
      )}

      <ConfirmDialog
        open={profileChangeOpen}
        title="Changer de profil ?"
        description="Le nouveau profil remplacera les informations structurées actuellement enregistrées."
        confirmLabel="Continuer"
        cancelLabel="Annuler"
        destructive
        onOpenChange={setProfileChangeOpen}
        onConfirm={() => {
          if (!pendingProfileType) return;
          setSelectedProfileType(pendingProfileType);
          setProfileModalOpen(true);
          setPendingProfileType(undefined);
        }}
      />
    </div>
  );
}
