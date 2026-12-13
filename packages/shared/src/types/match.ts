import { Gender } from "./user";

export type MatchStatus = "pending" | "matched" | "unmatched" | "blocked";

export interface Match {
  id: string;
  userId: string;
  matchedUserId: string;
  status: MatchStatus;
  likedByUserId?: string | null;
  createdAt: string;
  updatedAt: string;
  matchedUser?: ProfileSummary;
}

export interface ProfileSummary {
  id: string;
  userId: string;
  displayName: string;
  age: number;
  distanceKm?: number | null;
  primaryPhoto?: string | null;
  relationshipGoals: string[];
  interests: string[];
}

export interface LikeAction {
  targetUserId: string;
  action: "like" | "dislike" | "super_like";
}

export interface DiscoveryFilters {
  minAge?: number;
  maxAge?: number;
  maxDistanceKm?: number;
  interests?: string[];
  relationshipGoals?: string[];
  gender?: Gender[];
  recentlyActive?: boolean;
  limit?: number;
  offset?: number;
}

export type { Gender } from "./user";
