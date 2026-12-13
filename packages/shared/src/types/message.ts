import { ProfileSummary } from "./match";

export type MessageType = "text" | "image" | "voice";
export type MessageStatus = "sending" | "sent" | "delivered" | "read" | "failed";

export interface Message {
  id: string;
  conversationId: string;
  senderId: string;
  receiverId: string;
  type: MessageType;
  content: string;
  mediaUrl?: string | null;
  mediaThumbnailUrl?: string | null;
  durationSeconds?: number | null;
  status: MessageStatus;
  createdAt: string;
  readAt?: string | null;
}

export interface Conversation {
  id: string;
  participantIds: string[];
  lastMessage?: Message | null;
  lastMessageAt?: string | null;
  updatedAt: string;
  participants: ProfileSummary[];
}

export interface SendMessageInput {
  conversationId: string;
  receiverId: string;
  type: MessageType;
  content: string;
  mediaUrl?: string;
}

