export type Gender = "male" | "female" | "non_binary" | "prefer_not_to_say" | "other";
export type SexualOrientation =
  | "straight" | "gay" | "lesbian" | "bisexual" | "pansexual" | "asexual" | "queer" | "questioning" | "other";

export interface User {
  id: string;
  email: string;
  phone?: string | null;
  isEmailVerified: boolean;
  isPhoneVerified: boolean;
  isProfileVerified: boolean;
  isActive: boolean;
  lastActiveAt?: string | null;
}

export interface Profile {
  id: string;
  userId: string;
  firstName: string;
  lastName: string;
  displayName: string;
  bio?: string | null;
  dateOfBirth: string;
  gender: Gender;
  sexualOrientation: SexualOrientation;
  locationCity?: string | null;
  relationshipGoals: string[];
  interests: string[];
  lifestyle: string[];
  photos: { id: string; url: string; thumbnailUrl?: string | null; isPrimary: boolean }[];
  isProfileComplete: boolean;
  isProfileVisible: boolean;
}

export interface Match {
  id: string;
  matchedAt: string;
  user: Profile;
}

export interface Message {
  id: string;
  conversationId: string;
  senderId: string;
  type: "text" | "image" | "voice";
  content: string;
  status: "sent" | "delivered" | "read";
  createdAt: string;
}
