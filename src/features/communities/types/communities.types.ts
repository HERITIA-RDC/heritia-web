export type CommunitySectionSlug =
  "discussions" | "groupes" | "publier" | "contribuer" | "mes-contributions";
export type ModerationState = "open" | "closed" | "under-review" | "hidden";
export type ContributionStatus =
  "draft" | "submitted" | "under-review" | "approved" | "rejected";

export interface PublicCommunityMember {
  id: string;
  name: string;
  role: string;
  avatar?: string;
}
export interface Community {
  id: string;
  name: string;
  description: string;
  memberCount?: number;
}
export interface DiscussionContextLink {
  id: string;
  type: "article" | "expedition" | "museum" | "chronology" | "explorer";
  title: string;
  href: string;
}
export interface DiscussionReply {
  id: string;
  body: string;
  author: PublicCommunityMember;
  createdAt: string;
}
export interface Discussion {
  id: string;
  title: string;
  body: string;
  author: PublicCommunityMember;
  createdAt: string;
  moderationState: ModerationState;
  replies: DiscussionReply[];
  context?: DiscussionContextLink;
}
export interface Contribution {
  id: string;
  title: string;
  body: string;
  author: PublicCommunityMember;
  createdAt: string;
  status: ContributionStatus;
}
export interface CommunitiesSnapshot {
  communities: Community[];
  discussions: Discussion[];
  contributions: Contribution[];
}
export type CommunitiesResource =
  | { status: "loading" }
  | { status: "error"; message: string }
  | { status: "empty"; data: CommunitiesSnapshot }
  | { status: "ready"; data: CommunitiesSnapshot };
