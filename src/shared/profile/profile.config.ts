import { PROFILE_TYPES, type UserProfileType } from "./profile.types";

export type ProfileFieldName =
  | "institutionName"
  | "universityName"
  | "educationLevel"
  | "studyField"
  | "yearsOfExperience"
  | "professionalTitle"
  | "address"
  | "registrationNumber"
  | "postalBox"
  | "foundedYear"
  | "description";

export interface ProfileFieldConfig {
  name: ProfileFieldName;
  label: string;
  type: "text" | "number" | "textarea";
  required: boolean;
  placeholder?: string;
  helperText?: string;
}

export interface ProfileRequirements {
  type: UserProfileType;
  label: string;
  title: string;
  description: string;
  fields: ProfileFieldConfig[];
  documents?: { label: string; required: boolean };
  externalLinks?: boolean;
  images?: boolean;
}

const educationField: ProfileFieldConfig = {
  name: "educationLevel",
  label: "Niveau d’étude ou qualification",
  type: "text",
  required: true,
  placeholder: "Ex. secondaire, licence, master, doctorat…",
};

const experienceField: ProfileFieldConfig = {
  name: "yearsOfExperience",
  label: "Années d’expérience",
  type: "number",
  required: true,
  helperText: "Indiquez 0 si vous débutez.",
};

const professionalFields: ProfileFieldConfig[] = [
  educationField,
  experienceField,
];

const institutionFields: ProfileFieldConfig[] = [
  {
    name: "institutionName",
    label: "Nom de l’établissement",
    type: "text",
    required: true,
  },
  {
    name: "address",
    label: "Adresse complète",
    type: "text",
    required: true,
  },
  {
    name: "registrationNumber",
    label: "Matricule ou numéro officiel",
    type: "text",
    required: true,
  },
  {
    name: "postalBox",
    label: "Boîte postale",
    type: "text",
    required: false,
  },
  {
    name: "foundedYear",
    label: "Année de création",
    type: "number",
    required: true,
  },
  {
    name: "description",
    label: "Description",
    type: "textarea",
    required: true,
    helperText: "Présentez brièvement la mission et les activités de l’établissement.",
  },
];

function professional(
  type: UserProfileType,
  label: string,
  title: string,
): ProfileRequirements {
  return {
    type,
    label,
    title,
    description:
      "Ces informations nous aideront à adapter votre expérience. Les justificatifs seront examinés ultérieurement.",
    fields: professionalFields,
    documents: { label: "Documents justificatifs ou certifications", required: true },
    externalLinks: true,
  };
}

function institution(
  type: UserProfileType,
  label: string,
): ProfileRequirements {
  return {
    type,
    label,
    title: `Informations de votre ${label.toLocaleLowerCase("fr")}`,
    description:
      "Renseignez l’identité de l’établissement. Les documents légaux restent privés et ne valent pas vérification.",
    fields: institutionFields,
    documents: { label: "Documents légaux", required: true },
    externalLinks: true,
    images: true,
  };
}

export const PROFILE_REQUIREMENTS: Record<UserProfileType, ProfileRequirements> = {
  pupil: {
    type: "pupil",
    label: "Élève",
    title: "Votre parcours scolaire",
    description: "Ces informations permettront à HERITIA d’adapter votre expérience éducative.",
    fields: [
      { name: "institutionName", label: "École", type: "text", required: true },
      { name: "educationLevel", label: "Niveau d’étude", type: "text", required: true },
      { name: "studyField", label: "Section ou domaine d’étude", type: "text", required: false },
    ],
  },
  student: {
    type: "student",
    label: "Étudiant",
    title: "Votre parcours universitaire",
    description: "Ces informations permettront à HERITIA d’adapter votre expérience académique.",
    fields: [
      { name: "universityName", label: "Université", type: "text", required: true },
      educationField,
      { name: "studyField", label: "Section ou domaine d’étude", type: "text", required: true },
    ],
  },
  teacher: {
    type: "teacher",
    label: "Enseignant",
    title: "Votre profil d’enseignement",
    description: "Ces informations nous aideront à adapter votre expérience. Les justificatifs seront examinés ultérieurement.",
    fields: [
      { name: "institutionName", label: "Établissement ou école", type: "text", required: true },
      educationField,
      experienceField,
    ],
    documents: { label: "Documents justificatifs", required: true },
    externalLinks: true,
  },
  researcher: professional("researcher", "Chercheur", "Votre parcours de recherche"),
  historian: professional("historian", "Historien", "Votre parcours d’historien"),
  archaeologist: professional("archaeologist", "Archéologue", "Votre parcours d’archéologue"),
  "heritage-professional": professional("heritage-professional", "Professionnel du patrimoine", "Votre parcours professionnel"),
  "reading-professional": professional("reading-professional", "Professionnel de la lecture", "Votre parcours professionnel"),
  "history-culture-professional": professional("history-culture-professional", "Professionnel de l’histoire et de la culture", "Votre parcours professionnel"),
  other: {
    type: "other",
    label: "Autre",
    title: "Votre domaine professionnel",
    description: "Précisez votre activité afin que votre profil HERITIA reste utile et compréhensible.",
    fields: [
      { name: "professionalTitle", label: "Votre domaine ou profession", type: "text", required: true },
      experienceField,
    ],
    documents: { label: "Documents justificatifs ou certifications", required: true },
    externalLinks: true,
  },
  school: institution("school", "École"),
  university: institution("university", "Université"),
  museum: institution("museum", "Musée"),
};

export const PROFILE_OPTIONS = PROFILE_TYPES.map((type) => ({
  value: type,
  label: PROFILE_REQUIREMENTS[type].label,
}));

export const PLAYER_PROFILE_OPTIONS = PROFILE_OPTIONS.filter((option) =>
  option.value === "pupil" || option.value === "student",
);

export const PROFILE_DESCRIPTION_MAX_LENGTH = 1000;

export function isUserProfileType(value: string): value is UserProfileType {
  return value in PROFILE_REQUIREMENTS;
}

export function normalizeProfileType(value?: string): UserProfileType | undefined {
  if (!value) return undefined;
  if (isUserProfileType(value)) return value;
  const legacy: Record<string, UserProfileType> = {
    eleve: "pupil",
    etudiant: "student",
    enseignant: "teacher",
    chercheur: "researcher",
    archeologue: "archaeologist",
    "professionnel-patrimoine": "heritage-professional",
    "professionnel-culture": "history-culture-professional",
    passionne: "other",
  };
  return legacy[value];
}
