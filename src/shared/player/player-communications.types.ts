export type PlayerNotificationCategory =
  | "AFFILIATION"
  | "DOCUMENT"
  | "MESSAGE"
  | "ACTIVITY"
  | "PUBLICATION"
  | "SECURITY"
  | "SYSTEM";

export interface PlayerNotification {
  id: string;
  category: PlayerNotificationCategory;
  title: string;
  detail: string;
  read: boolean;
  createdAt: string;
  resourcePath?: string;
  actorName?: string;
  institutionName?: string;
}

export type MessageParticipantKind =
  | "PLAYER"
  | "INSTITUTION_ADMIN"
  | "HERITIA_ADMIN";

export interface MessageParticipant {
  id: string;
  name: string;
  kind: MessageParticipantKind;
  institutionName?: string;
}

export interface PlayerMessage {
  id: string;
  threadId: string;
  parentMessageId?: string;
  subject: string;
  body: string;
  sender: MessageParticipant;
  recipients: readonly MessageParticipant[];
  createdAt: string;
  readAt?: string;
}

export interface PlayerConversation {
  threadId: string;
  subject: string;
  institutionName?: string;
  participants: readonly MessageParticipant[];
  messages: readonly PlayerMessage[];
  unreadCount: number;
  updatedAt: string;
}

export interface PlayerCommunicationPage<T> {
  items: readonly T[];
}

export interface SendPlayerMessageInput {
  threadId?: string;
  parentMessageId?: string;
  subject: string;
  body: string;
  institutionId?: string;
}
