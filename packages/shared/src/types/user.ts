import {
  Gender,
  SexualOrientation,
  GENDERS,
  SEXUAL_ORIENTATIONS,
} from "../constants";

export { Gender, SexualOrientation, GENDERS, SEXUAL_ORIENTATIONS };

export interface User {
  id: string;
  email: string;
  phone?: string | null;
  passwordHash?: string | null;
  isEmailVerified: boolean;
  isPhoneVerified: boolean;
  isTwoFactorEnabled: boolean;
  isProfileVerified: boolean;
  isActive: boolean;
  isBanned: boolean;
  bannedAt?: string | null;
  banReason?: string | null;
  lastActiveAt?: string | null;
  pushToken?: string | null;
  fcmToken?: string | null;
  apnsToken?: string | null;
  createdAt: string;
  updatedAt: string;
  deletedAt?: string | null;
}

export interface AuthRegisterInput {
  email: string;
  password: string;
  firstName: string;
  lastName: string;
  dateOfBirth: string;
  gender: Gender;
  sexualOrientation: SexualOrientation;
}

export interface AuthLoginInput {
  email: string;
  password: string;
}

export interface AuthResponse {
  user: User;
  accessToken: string;
  refreshToken: string;
}

export interface JwtPayload {
  sub: string;
  email: string;
  type: "access" | "refresh";
}
