import { Gender, SexualOrientation } from "./user";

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
  locationRegion?: string | null;
  locationCountry?: string | null;
  latitude?: number | null;
  longitude?: number | null;
  distanceKm?: number | null;
  lookingForGender?: Gender[];
  lookingForOrientation?: SexualOrientation[];
  minAge?: number | null;
  maxAge?: number | null;
  maxDistanceKm?: number | null;
  relationshipGoals: string[];
  interests: string[];
  personalityTraits: string[];
  lifestyle: string[];
  photos: ProfilePhoto[];
  videos: ProfileVideo[];
  isProfileComplete: boolean;
  isProfileVisible: boolean;
  showAge: boolean;
  showDistance: boolean;
  showOnlineStatus: boolean;
  createdAt: string;
  updatedAt: string;
}

export interface ProfilePhoto {
  id: string;
  url: string;
  thumbnailUrl?: string | null;
  order: number;
  isPrimary: boolean;
  uploadedAt: string;
}

export interface ProfileVideo {
  id: string;
  url: string;
  thumbnailUrl?: string | null;
  order: number;
  uploadedAt: string;
}

export interface UpdateProfileInput {
  firstName?: string;
  lastName?: string;
  displayName?: string;
  bio?: string;
  locationCity?: string | null;
  locationRegion?: string | null;
  locationCountry?: string | null;
  relationshipGoals?: string[];
  interests?: string[];
  personalityTraits?: string[];
  lifestyle?: string[];
  minAge?: number | null;
  maxAge?: number | null;
  maxDistanceKm?: number | null;
  lookingForGender?: Gender[] | null;
  isProfileVisible?: boolean;
  showAge?: boolean;
  showDistance?: boolean;
  showOnlineStatus?: boolean;
}

export type { Gender, SexualOrientation } from "./user";
