export const PROFILE_TYPES = [
  "pupil",
  "student",
  "teacher",
  "researcher",
  "historian",
  "archaeologist",
  "heritage-professional",
  "reading-professional",
  "history-culture-professional",
  "other",
  "school",
  "university",
  "museum",
] as const;

export type UserProfileType = (typeof PROFILE_TYPES)[number];

export type VerificationStatus = "pending" | "verified" | "rejected";

export interface ProfileDocument {
  id: string;
  name: string;
  mimeType: string;
  size: number;
  status: VerificationStatus;
}

export interface ExternalLink {
  id: string;
  label: string;
  url: string;
}

export interface ProfileFileSelection {
  metadata: ProfileDocument;
  file: File;
  previewUrl?: string;
}

export interface PupilProfileDetails {
  type: "pupil";
  institutionName: string;
  educationLevel: string;
  studyField?: string;
}

export interface StudentProfileDetails {
  type: "student";
  universityName: string;
  educationLevel: string;
  studyField: string;
}

export interface TeacherProfileDetails {
  type: "teacher";
  institutionName: string;
  educationLevel: string;
  yearsOfExperience: number;
  documents: ProfileDocument[];
  externalLinks: ExternalLink[];
}

export type SpecializedProfessionalType =
  | "researcher"
  | "historian"
  | "archaeologist"
  | "heritage-professional"
  | "reading-professional"
  | "history-culture-professional";

export interface ProfessionalProfileDetails {
  type: SpecializedProfessionalType;
  educationLevel: string;
  yearsOfExperience: number;
  documents: ProfileDocument[];
  externalLinks: ExternalLink[];
}

export interface OtherProfileDetails {
  type: "other";
  professionalTitle: string;
  yearsOfExperience: number;
  documents: ProfileDocument[];
  externalLinks: ExternalLink[];
}

export type InstitutionProfileType = "school" | "university" | "museum";

export interface InstitutionProfileDetails {
  type: InstitutionProfileType;
  institutionName: string;
  address: string;
  registrationNumber: string;
  postalBox?: string;
  foundedYear: number;
  legalDocuments: ProfileDocument[];
  images: ProfileDocument[];
  externalLinks: ExternalLink[];
  description: string;
}

export type ProfileDetails =
  | PupilProfileDetails
  | StudentProfileDetails
  | TeacherProfileDetails
  | ProfessionalProfileDetails
  | OtherProfileDetails
  | InstitutionProfileDetails;

export interface ProfileDetailsDraft {
  details: ProfileDetails;
  documentFiles: ProfileFileSelection[];
  imageFiles: ProfileFileSelection[];
}

export interface PublicUserProfile {
  type: UserProfileType;
  label: string;
  headline?: string;
  educationLevel?: string;
  yearsOfExperience?: number;
  description?: string;
}

export interface ProfileSummaryItem {
  label: string;
  value: string;
}
