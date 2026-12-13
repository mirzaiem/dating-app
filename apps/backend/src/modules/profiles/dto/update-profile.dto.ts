import {
  IsString,
  IsOptional,
  MaxLength,
  IsArray,
  IsNumber,
  Min,
  Max,
  IsBoolean,
  IsDateString,
  IsIn,
} from "class-validator";
import { GENDERS, SEXUAL_ORIENTATIONS } from "@dating/shared";

export class UpdateProfileDto {
  @IsOptional()
  @IsString()
  firstName?: string;

  @IsOptional()
  @IsString()
  lastName?: string;

  @IsOptional()
  @IsString()
  @MaxLength(30)
  displayName?: string;

  @IsOptional()
  @IsString()
  bio?: string;

  @IsOptional()
  @IsDateString()
  dateOfBirth?: string;

  @IsOptional()
  @IsIn(GENDERS)
  gender?: string;

  @IsOptional()
  @IsIn(SEXUAL_ORIENTATIONS)
  sexualOrientation?: string;

  @IsOptional()
  @IsString()
  locationCity?: string;

  @IsOptional()
  @IsString()
  locationRegion?: string;

  @IsOptional()
  @IsString()
  locationCountry?: string;

  @IsOptional()
  @IsNumber()
  latitude?: number;

  @IsOptional()
  @IsNumber()
  longitude?: number;

  @IsOptional()
  @IsArray()
  relationshipGoals?: string[];

  @IsOptional()
  @IsArray()
  interests?: string[];

  @IsOptional()
  @IsArray()
  personalityTraits?: string[];

  @IsOptional()
  @IsArray()
  lifestyle?: string[];

  @IsOptional()
  @IsNumber()
  @Min(18)
  @Max(100)
  minAge?: number;

  @IsOptional()
  @IsNumber()
  @Min(18)
  @Max(100)
  maxAge?: number;

  @IsOptional()
  @IsNumber()
  @Min(1)
  maxDistanceKm?: number;

  @IsOptional()
  @IsArray()
  @IsIn(GENDERS, { each: true })
  lookingForGender?: string[];

  @IsOptional()
  @IsBoolean()
  isProfileVisible?: boolean;

  @IsOptional()
  @IsBoolean()
  showAge?: boolean;

  @IsOptional()
  @IsBoolean()
  showDistance?: boolean;

  @IsOptional()
  @IsBoolean()
  showOnlineStatus?: boolean;
}
