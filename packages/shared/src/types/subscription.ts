import { SubscriptionTier, SubscriptionPlan } from "../constants";

export type SubscriptionStatus = "active" | "canceled" | "past_due" | "expired";

export interface Subscription {
  id: string;
  userId: string;
  tier: SubscriptionTier;
  plan: SubscriptionPlan;
  status: SubscriptionStatus;
  startsAt: string;
  endsAt?: string | null;
  autoRenew: boolean;
  platformStore: "apple" | "google" | "web" | null;
  storeProductId?: string | null;
  storeTransactionId?: string | null;
  createdAt: string;
  updatedAt: string;
}

export interface PurchaseReceipt {
  platformStore: "apple" | "google";
  productId: string;
  transactionId: string;
  receiptData: string;
  signature?: string;
}
