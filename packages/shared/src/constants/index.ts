export const APP_NAME = "DateAI";
export const API_VERSION = "v1";

export const MAX_PHOTOS = 6;
export const MAX_VIDEOS = 3;
export const MAX_BIO_LENGTH = 500;
export const MAX_DISPLAY_NAME_LENGTH = 30;

export const DEFAULT_MAX_DISTANCE_KM = 50;
export const MIN_AGE = 18;
export const MAX_AGE = 100;

export const GENDERS = [
  "male",
  "female",
  "non_binary",
  "prefer_not_to_say",
  "other",
] as const;

export const SEXUAL_ORIENTATIONS = [
  "straight",
  "gay",
  "lesbian",
  "bisexual",
  "pansexual",
  "asexual",
  "queer",
  "questioning",
  "other",
] as const;

export type Gender = (typeof GENDERS)[number];
export type SexualOrientation = (typeof SEXUAL_ORIENTATIONS)[number];

export const SUBSCRIPTION_TIERS = ["free", "premium"] as const;
export const SUBSCRIPTION_PLANS = ["monthly", "yearly"] as const;
export type SubscriptionTier = (typeof SUBSCRIPTION_TIERS)[number];
export type SubscriptionPlan = (typeof SUBSCRIPTION_PLANS)[number];

export const PREMIUM_FEATURES = [
  "unlimited_likes",
  "see_who_liked_you",
  "advanced_filters",
  "boost_profile",
  "rewind_last_swipe",
  "read_receipts",
] as const;

export type PremiumFeature = (typeof PREMIUM_FEATURES)[number];
