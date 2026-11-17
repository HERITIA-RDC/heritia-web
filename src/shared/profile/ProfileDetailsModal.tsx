import { Dialog } from "@base-ui/react/dialog";
import {
  FileCheck2,
  ImagePlus,
  Link2,
  Plus,
  ShieldCheck,
  Trash2,
  UploadCloud,
  X,
} from "lucide-react";
import {
  useEffect,
  useId,
  useRef,
  useState,
  type ChangeEvent,
  type DragEvent,
  type FormEvent,
} from "react";
import { Button } from "@/shared/components/ui/Button";
import { Input } from "@/shared/components/ui/Input";
import { Textarea } from "@/shared/components/ui/Textarea";
import {
  PROFILE_DESCRIPTION_MAX_LENGTH,
  PROFILE_REQUIREMENTS,
  type ProfileFieldConfig,
} from "./profile.config";
import type {
  ExternalLink,
  ProfileDetails,
  ProfileDetailsDraft,
  ProfileDocument,
  ProfileFileSelection,
  UserProfileType,
} from "./profile.types";
import {
  buildProfileDetails,
  documentMetadata,
  documentsFromProfile,
  imagesFromProfile,
  linksFromProfile,
  valuesFromProfile,
  type ProfileFormValues,
} from "./profile.utils";

interface ProfileDetailsModalProps {
  open: boolean;
  profileType: UserProfileType;
  initialValue?: ProfileDetails;
  onOpenChange: (open: boolean) => void;
  onConfirm: (draft: ProfileDetailsDraft) => void;
}

type FieldErrors = Record<string, string>;

const fileStatus = {
  pending: { label: "En attente de vérification", className: "text-amber-700" },
  verified: { label: "Vérifié", className: "text-emerald-700" },
  rejected: { label: "À corriger", className: "text-red-700" },
} as const;

function formatFileSize(size: number): string {
  if (size < 1024 * 1024) return `${Math.max(1, Math.round(size / 1024))} Ko`;
  return `${(size / (1024 * 1024)).toFixed(1)} Mo`;
}

function isValidUrl(value: string): boolean {
  try {
    const url = new URL(value);
    return url.protocol === "http:" || url.protocol === "https:";
  } catch {
    return false;
  }
}

function selectedFiles(files: File[]): ProfileFileSelection[] {
  return files.map((file) => ({ file, metadata: documentMetadata(file) }));
}

function ProfileField({
  field,
  value,
  error,
  onChange,
}: {
  field: ProfileFieldConfig;
  value: string;
  error?: string;
  onChange: (value: string) => void;
}) {
  const requirement = field.required ? " (requis)" : " (optionnel)";
  if (field.type === "textarea") {
    return (
      <Textarea
        label={`${field.label}${requirement}`}
        value={value}
        aria-required={field.required}
        placeholder={field.placeholder}
        helperText={field.helperText}
        error={error}
        maxLength={PROFILE_DESCRIPTION_MAX_LENGTH}
        showCount
        resize="vertical"
        rows={4}
        onChange={(event) => onChange(event.target.value)}
      />
    );
  }
  return (
    <Input
      label={`${field.label}${requirement}`}
      type={field.type}
      min={field.name === "yearsOfExperience" ? 0 : undefined}
      max={field.name === "yearsOfExperience" ? 80 : field.name === "foundedYear" ? new Date().getFullYear() : undefined}
      aria-required={field.required}
      placeholder={field.placeholder}
      helperText={field.helperText}
      value={value}
      error={error}
      onChange={(event) => onChange(event.target.value)}
    />
  );
}

function FileList({
  files,
  onRemove,
}: {
  files: ProfileDocument[];
  onRemove: (id: string) => void;
}) {
  if (!files.length) return null;
  return (
    <ul className="mt-3 space-y-2" aria-label="Fichiers ajoutés">
      {files.map((file) => (
        <li key={file.id} className="flex items-center gap-3 rounded-xl border border-slate-200 bg-white p-3">
          <FileCheck2 className="h-5 w-5 shrink-0 text-emerald-700" aria-hidden="true" />
          <span className="min-w-0 flex-1">
            <span className="block truncate text-sm font-medium text-slate-800">{file.name}</span>
            <span className={`block text-xs ${fileStatus[file.status].className}`}>
              {formatFileSize(file.size)} · {fileStatus[file.status].label}
            </span>
          </span>
          <button
            type="button"
            onClick={() => onRemove(file.id)}
            className="rounded-lg p-2 text-slate-500 hover:bg-red-50 hover:text-red-700 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-700"
            aria-label={`Supprimer ${file.name}`}
          >
            <Trash2 className="h-4 w-4" aria-hidden="true" />
          </button>
        </li>
      ))}
    </ul>
  );
}

export function ProfileDetailsModal({
  open,
  profileType,
  initialValue,
  onOpenChange,
  onConfirm,
}: ProfileDetailsModalProps) {
  const config = PROFILE_REQUIREMENTS[profileType];
  const institutionProfile = ["school", "university", "museum"].includes(
    profileType,
  );
  const documentInputId = useId();
  const imageInputId = useId();
  const documentInput = useRef<HTMLInputElement>(null);
  const imageInput = useRef<HTMLInputElement>(null);
  const [values, setValues] = useState<ProfileFormValues>(() =>
    valuesFromProfile(initialValue),
  );
  const [documents, setDocuments] = useState<ProfileDocument[]>(() =>
    documentsFromProfile(initialValue),
  );
  const [documentFiles, setDocumentFiles] = useState<ProfileFileSelection[]>([]);
  const [images, setImages] = useState<ProfileDocument[]>(() =>
    imagesFromProfile(initialValue),
  );
  const [imageFiles, setImageFiles] = useState<ProfileFileSelection[]>([]);
  const [links, setLinks] = useState<ExternalLink[]>(() =>
    linksFromProfile(initialValue),
  );
  const [errors, setErrors] = useState<FieldErrors>({});

  function resetForm() {
    imageFiles.forEach((item) => {
      if (item.previewUrl) URL.revokeObjectURL(item.previewUrl);
    });
    setValues(valuesFromProfile(initialValue));
    setDocuments(documentsFromProfile(initialValue));
    setImages(imagesFromProfile(initialValue));
    setLinks(linksFromProfile(initialValue));
    setDocumentFiles([]);
    setImageFiles([]);
    setErrors({});
  }

  function handleOpenChange(nextOpen: boolean) {
    if (!nextOpen) resetForm();
    onOpenChange(nextOpen);
  }

  const imageFilesRef = useRef<ProfileFileSelection[]>([]);

  useEffect(() => {
    imageFilesRef.current = imageFiles;
  }, [imageFiles]);

  useEffect(
    () => () => {
      imageFilesRef.current.forEach((item) => {
        if (item.previewUrl) URL.revokeObjectURL(item.previewUrl);
      });
    },
    [],
  );

  function addDocuments(files: File[]) {
    const next = selectedFiles(files);
    setDocumentFiles((current) => [...current, ...next]);
    setDocuments((current) => [...current, ...next.map((item) => item.metadata)]);
    setErrors((current) => ({ ...current, documents: "" }));
  }

  function addImages(files: File[]) {
    const valid = files.filter((file) => file.type.startsWith("image/"));
    const next = selectedFiles(valid).map((item) => ({
      ...item,
      previewUrl: URL.createObjectURL(item.file),
    }));
    setImageFiles((current) => [...current, ...next]);
    setImages((current) => [...current, ...next.map((item) => item.metadata)]);
    if (valid.length !== files.length) {
      setErrors((current) => ({ ...current, images: "Sélectionnez uniquement des images." }));
    }
  }

  function removeDocument(id: string) {
    setDocuments((current) => current.filter((item) => item.id !== id));
    setDocumentFiles((current) => current.filter((item) => item.metadata.id !== id));
  }

  function removeImage(id: string) {
    const selected = imageFiles.find((item) => item.metadata.id === id);
    if (selected?.previewUrl) URL.revokeObjectURL(selected.previewUrl);
    setImages((current) => current.filter((item) => item.id !== id));
    setImageFiles((current) => current.filter((item) => item.metadata.id !== id));
  }

  function addLink() {
    setLinks((current) => [...current, { id: crypto.randomUUID(), label: "", url: "" }]);
  }

  function updateLink(id: string, change: Partial<ExternalLink>) {
    setLinks((current) => current.map((item) => (item.id === id ? { ...item, ...change } : item)));
  }

  function validate(): FieldErrors {
    const next: FieldErrors = {};
    config.fields.forEach((field) => {
      const value = values[field.name]?.trim() ?? "";
      if (field.required && !value) next[field.name] = "Champ obligatoire";
      if (field.name === "yearsOfExperience" && value && (!Number.isInteger(Number(value)) || Number(value) < 0 || Number(value) > 80)) {
        next[field.name] = "Indiquez un nombre entier entre 0 et 80.";
      }
      if (field.name === "foundedYear" && value) {
        const year = Number(value);
        if (!Number.isInteger(year) || year < 1000 || year > new Date().getFullYear()) {
          next[field.name] = "Indiquez une année valide.";
        }
      }
    });
    if (config.documents?.required && !documents.length) next.documents = "Ajoutez au moins un document.";
    links.forEach((link) => {
      if (!link.url.trim() || !isValidUrl(link.url)) next[`link-${link.id}`] = "Saisissez une URL http(s) valide.";
    });
    return next;
  }

  function submit(event: FormEvent) {
    event.preventDefault();
    const nextErrors = validate();
    setErrors(nextErrors);
    if (Object.values(nextErrors).some(Boolean)) return;
    onConfirm({
      details: buildProfileDetails(profileType, values, documents, links, images),
      documentFiles,
      imageFiles,
    });
    onOpenChange(false);
  }

  function handleDrop(event: DragEvent<HTMLDivElement>, kind: "documents" | "images") {
    event.preventDefault();
    const files = Array.from(event.dataTransfer.files);
    if (kind === "documents") addDocuments(files);
    else addImages(files);
  }

  return (
    <Dialog.Root open={open} onOpenChange={handleOpenChange}>
      <Dialog.Portal>
        <Dialog.Backdrop className="fixed inset-0 z-80 bg-slate-950/50 backdrop-blur-[2px] transition-opacity duration-200 data-[ending-style]:opacity-0 data-[starting-style]:opacity-0" />
        <Dialog.Viewport className="fixed inset-0 z-90 flex items-end justify-center overflow-hidden sm:items-center sm:p-6">
          <Dialog.Popup className={`flex max-h-[96dvh] w-full flex-col rounded-t-[1.75rem] border border-slate-200 bg-white shadow-[0_28px_90px_rgba(15,23,42,.28)] outline-none transition duration-200 data-[ending-style]:translate-y-3 data-[ending-style]:opacity-0 data-[starting-style]:translate-y-3 data-[starting-style]:opacity-0 sm:max-h-[90dvh] sm:rounded-[1.75rem] ${institutionProfile ? "max-w-5xl" : "max-w-2xl"}`}>
            <header className="flex shrink-0 items-start gap-3 border-b border-slate-200 px-5 py-4 sm:px-7">
              <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-emerald-50 text-emerald-800">
                <ShieldCheck className="h-5 w-5" aria-hidden="true" />
              </span>
              <div className="min-w-0 flex-1">
                <p className="text-xs font-bold uppercase tracking-[.16em] text-emerald-800">Complétez votre profil</p>
                <Dialog.Title className="mt-1 text-xl font-bold tracking-tight text-slate-950 sm:text-2xl">{config.title}</Dialog.Title>
                <Dialog.Description className="mt-1.5 max-w-2xl text-sm leading-6 text-slate-600">{config.description}</Dialog.Description>
              </div>
              <Dialog.Close className="rounded-xl p-2 text-slate-500 hover:bg-slate-100 hover:text-slate-900 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-700" aria-label="Fermer">
                <X className="h-5 w-5" aria-hidden="true" />
              </Dialog.Close>
            </header>

            <form onSubmit={submit} className="flex min-h-0 flex-1 flex-col">
              <div className={`min-h-0 flex-1 overflow-y-auto overscroll-contain px-5 py-6 sm:px-7 ${institutionProfile ? "grid gap-8 lg:grid-cols-12 lg:gap-x-10" : "space-y-7"}`}>
                <section aria-labelledby="profile-information-title" className={institutionProfile ? "lg:col-span-7" : undefined}>
                  <h3 id="profile-information-title" className="text-xs font-bold uppercase tracking-[.14em] text-slate-500">Informations</h3>
                  <div className="mt-4 grid gap-5 sm:grid-cols-2">
                    {config.fields.map((field) => (
                      <div key={field.name} className={field.type === "textarea" ? "sm:col-span-2" : undefined}>
                        <ProfileField
                          field={field}
                          value={values[field.name] ?? ""}
                          error={errors[field.name]}
                          onChange={(value) => {
                            setValues((current) => ({ ...current, [field.name]: value }));
                            setErrors((current) => ({ ...current, [field.name]: "" }));
                          }}
                        />
                      </div>
                    ))}
                  </div>
                </section>

                {config.documents && (
                  <section aria-labelledby="profile-documents-title" className={institutionProfile ? "lg:col-span-5 lg:border-l lg:border-slate-100 lg:pl-8" : undefined}>
                    <div className="flex items-start gap-3">
                      <div className="flex-1">
                        <h3 id="profile-documents-title" className="text-xs font-bold uppercase tracking-[.14em] text-slate-500">{config.documents.label}</h3>
                        <p className="mt-2 text-xs leading-5 text-slate-500">Privés par défaut. Un document fourni n’est pas un document vérifié.</p>
                      </div>
                      {!config.documents.required && <span className="text-xs text-slate-500">Optionnel</span>}
                    </div>
                    <div
                      role="button"
                      tabIndex={0}
                      onClick={() => documentInput.current?.click()}
                      onKeyDown={(event) => (event.key === "Enter" || event.key === " ") && documentInput.current?.click()}
                      onDragOver={(event) => event.preventDefault()}
                      onDrop={(event) => handleDrop(event, "documents")}
                      className="mt-4 flex cursor-pointer flex-col items-center rounded-2xl border border-dashed border-emerald-300 bg-emerald-50/50 px-5 py-6 text-center outline-none transition hover:bg-emerald-50 focus-visible:ring-2 focus-visible:ring-emerald-700"
                    >
                      <UploadCloud className="h-6 w-6 text-emerald-800" aria-hidden="true" />
                      <span className="mt-2 text-sm font-semibold text-slate-800">Choisir ou déposer des documents</span>
                      <span className="mt-1 text-xs text-slate-500">Plusieurs fichiers sont acceptés</span>
                    </div>
                    <input
                      ref={documentInput}
                      id={documentInputId}
                      className="sr-only"
                      type="file"
                      multiple
                      aria-label={config.documents.label}
                      onChange={(event: ChangeEvent<HTMLInputElement>) => {
                        addDocuments(Array.from(event.target.files ?? []));
                        event.target.value = "";
                      }}
                    />
                    {errors.documents && <p className="mt-2 text-sm text-red-600" role="alert">{errors.documents}</p>}
                    <FileList files={documents} onRemove={removeDocument} />
                  </section>
                )}

                {config.externalLinks && (
                  <section aria-labelledby="profile-links-title" className={institutionProfile ? "lg:col-span-7" : undefined}>
                    <div className="flex items-center justify-between gap-4">
                      <div>
                        <h3 id="profile-links-title" className="text-xs font-bold uppercase tracking-[.14em] text-slate-500">Liens associés</h3>
                        <p className="mt-1 text-xs text-slate-500">Optionnel · portfolio, publication, page institutionnelle…</p>
                      </div>
                      <Button type="button" variant="outline" size="sm" onClick={addLink} leftIcon={<Plus className="h-4 w-4" />}>Ajouter</Button>
                    </div>
                    <div className="mt-4 space-y-4">
                      {links.map((link) => (
                        <div key={link.id} className="grid gap-3 rounded-2xl border border-slate-200 p-4 sm:grid-cols-[.7fr_1.3fr_auto] sm:items-start">
                          <Input label="Nom du lien" value={link.label} placeholder="Ex. Portfolio" onChange={(event) => updateLink(link.id, { label: event.target.value })} />
                          <Input label="URL" type="url" value={link.url} error={errors[`link-${link.id}`]} leftIcon={<Link2 className="h-4 w-4" />} placeholder="https://…" onChange={(event) => updateLink(link.id, { url: event.target.value })} />
                          <button type="button" onClick={() => setLinks((current) => current.filter((item) => item.id !== link.id))} className="mt-7 rounded-xl p-2.5 text-slate-500 hover:bg-red-50 hover:text-red-700" aria-label="Supprimer ce lien"><Trash2 className="h-4 w-4" /></button>
                        </div>
                      ))}
                    </div>
                  </section>
                )}

                {config.images && (
                  <section aria-labelledby="profile-images-title" className={institutionProfile ? "lg:col-span-5 lg:border-l lg:border-slate-100 lg:pl-8" : undefined}>
                    <div className="flex items-center justify-between">
                      <div>
                        <h3 id="profile-images-title" className="text-xs font-bold uppercase tracking-[.14em] text-slate-500">Images de l’établissement</h3>
                        <p className="mt-1 text-xs text-slate-500">Optionnel</p>
                      </div>
                      <Button type="button" variant="outline" size="sm" onClick={() => imageInput.current?.click()} leftIcon={<ImagePlus className="h-4 w-4" />}>Ajouter</Button>
                    </div>
                    <div onDragOver={(event) => event.preventDefault()} onDrop={(event) => handleDrop(event, "images")} className="mt-4 rounded-2xl border border-dashed border-slate-300 p-4">
                      {imageFiles.length ? (
                        <div className="grid grid-cols-2 gap-3 sm:grid-cols-3">
                          {imageFiles.map((item) => (
                            <div key={item.metadata.id} className="relative overflow-hidden rounded-xl bg-slate-100">
                              <img src={item.previewUrl} alt={`Aperçu de ${item.metadata.name}`} className="aspect-video h-full w-full object-cover" />
                              <button type="button" onClick={() => removeImage(item.metadata.id)} className="absolute right-2 top-2 rounded-lg bg-white/90 p-2 text-red-700 shadow" aria-label={`Supprimer ${item.metadata.name}`}><Trash2 className="h-4 w-4" /></button>
                            </div>
                          ))}
                        </div>
                      ) : (
                        <p className="py-3 text-center text-sm text-slate-500">Déposez des images ici ou utilisez « Ajouter ».</p>
                      )}
                      {images.filter((image) => !imageFiles.some((item) => item.metadata.id === image.id)).length > 0 && (
                        <FileList files={images.filter((image) => !imageFiles.some((item) => item.metadata.id === image.id))} onRemove={removeImage} />
                      )}
                    </div>
                    <input ref={imageInput} id={imageInputId} className="sr-only" type="file" accept="image/*" multiple aria-label="Images de l'établissement" onChange={(event) => { addImages(Array.from(event.target.files ?? [])); event.target.value = ""; }} />
                    {errors.images && <p className="mt-2 text-sm text-red-600" role="alert">{errors.images}</p>}
                  </section>
                )}
              </div>

              <footer className="flex shrink-0 flex-col-reverse gap-2 border-t border-slate-200 bg-slate-50/60 px-5 py-4 sm:flex-row sm:justify-end sm:px-7">
                <Dialog.Close className="inline-flex min-h-11 items-center justify-center rounded-full px-5 text-sm font-semibold text-slate-700 hover:bg-slate-100 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-700">Annuler</Dialog.Close>
                <Button type="submit" rightIcon={<Plus className="hidden" aria-hidden="true" />}>Valider les informations</Button>
              </footer>
            </form>
          </Dialog.Popup>
        </Dialog.Viewport>
      </Dialog.Portal>
    </Dialog.Root>
  );
}
