import { PROFILE_REQUIREMENTS } from "./profile.config";
import type {
  ExternalLink,
  ProfileDetails,
  ProfileDocument,
  PublicUserProfile,
  ProfileSummaryItem,
  UserProfileType,
} from "./profile.types";

export type ProfileFormValues = Record<string, string>;

export function documentMetadata(file: File): ProfileDocument {
  return {
    id: crypto.randomUUID(),
    name: file.name,
    mimeType: file.type || "application/octet-stream",
    size: file.size,
    status: "pending",
  };
}

export function valuesFromProfile(details?: ProfileDetails): ProfileFormValues {
  if (!details) return {};
  return Object.fromEntries(
    Object.entries(details)
      .filter(([, value]) => typeof value === "string" || typeof value === "number")
      .map(([key, value]) => [key, String(value)]),
  );
}

export function linksFromProfile(details?: ProfileDetails): ExternalLink[] {
  return details && "externalLinks" in details ? details.externalLinks : [];
}

export function documentsFromProfile(details?: ProfileDetails): ProfileDocument[] {
  if (!details) return [];
  if ("legalDocuments" in details) return details.legalDocuments;
  return "documents" in details ? details.documents : [];
}

export function imagesFromProfile(details?: ProfileDetails): ProfileDocument[] {
  return details && "images" in details ? details.images : [];
}

function requiredText(values: ProfileFormValues, key: string): string {
  return values[key]?.trim() ?? "";
}

function numeric(values: ProfileFormValues, key: string): number {
  return Number(values[key]);
}

export function buildProfileDetails(
  type: UserProfileType,
  values: ProfileFormValues,
  documents: ProfileDocument[],
  links: ExternalLink[],
  images: ProfileDocument[],
): ProfileDetails {
  switch (type) {
    case "pupil":
      return {
        type,
        institutionName: requiredText(values, "institutionName"),
        educationLevel: requiredText(values, "educationLevel"),
        studyField: requiredText(values, "studyField") || undefined,
      };
    case "student":
      return {
        type,
        universityName: requiredText(values, "universityName"),
        educationLevel: requiredText(values, "educationLevel"),
        studyField: requiredText(values, "studyField"),
      };
    case "teacher":
      return {
        type,
        institutionName: requiredText(values, "institutionName"),
        educationLevel: requiredText(values, "educationLevel"),
        yearsOfExperience: numeric(values, "yearsOfExperience"),
        documents,
        externalLinks: links,
      };
    case "researcher":
    case "historian":
    case "archaeologist":
    case "heritage-professional":
    case "reading-professional":
    case "history-culture-professional":
      return {
        type,
        educationLevel: requiredText(values, "educationLevel"),
        yearsOfExperience: numeric(values, "yearsOfExperience"),
        documents,
        externalLinks: links,
      };
    case "other":
      return {
        type,
        professionalTitle: requiredText(values, "professionalTitle"),
        yearsOfExperience: numeric(values, "yearsOfExperience"),
        documents,
        externalLinks: links,
      };
    case "school":
    case "university":
    case "museum":
      return {
        type,
        institutionName: requiredText(values, "institutionName"),
        address: requiredText(values, "address"),
        registrationNumber: requiredText(values, "registrationNumber"),
        postalBox: requiredText(values, "postalBox") || undefined,
        foundedYear: numeric(values, "foundedYear"),
        legalDocuments: documents,
        images,
        externalLinks: links,
        description: requiredText(values, "description"),
      };
  }
}

export function getPublicProfile(details?: ProfileDetails): PublicUserProfile | undefined {
  if (!details) return undefined;
  const result: PublicUserProfile = {
    type: details.type,
    label: PROFILE_REQUIREMENTS[details.type].label,
  };
  if ("institutionName" in details) result.headline = details.institutionName;
  if ("universityName" in details) result.headline = details.universityName;
  if ("professionalTitle" in details) result.headline = details.professionalTitle;
  if ("educationLevel" in details) result.educationLevel = details.educationLevel;
  if ("yearsOfExperience" in details) result.yearsOfExperience = details.yearsOfExperience;
  if ("description" in details) result.description = details.description;
  return result;
}

export function getProfileSummary(details?: ProfileDetails): ProfileSummaryItem[] {
  if (!details) return [];

  const items: ProfileSummaryItem[] = [];
  const add = (label: string, value?: string | number) => {
    if (value !== undefined && value !== "") {
      items.push({ label, value: String(value) });
    }
  };

  if ("institutionName" in details) add("Établissement", details.institutionName);
  if ("universityName" in details) add("Université", details.universityName);
  if ("professionalTitle" in details) add("Domaine ou profession", details.professionalTitle);
  if ("educationLevel" in details) add("Niveau ou qualification", details.educationLevel);
  if ("studyField" in details) add("Section ou domaine d'étude", details.studyField);
  if ("yearsOfExperience" in details) add("Expérience", `${details.yearsOfExperience} an${details.yearsOfExperience > 1 ? "s" : ""}`);
  if ("address" in details) add("Adresse complète", details.address);
  if ("registrationNumber" in details) add("Matricule ou numéro officiel", details.registrationNumber);
  if ("postalBox" in details) add("Boîte postale", details.postalBox);
  if ("foundedYear" in details) add("Année de création", details.foundedYear);
  if ("description" in details) add("Description", details.description);

  return items;
}
