import {
  IsEmail,
  IsString,
  MinLength,
  IsDateString,
  IsIn,
  IsOptional,
  MaxLength,
} from "class-validator";
import { GENDERS, SEXUAL_ORIENTATIONS } from "@dating/shared";

export class RegisterDto {
  @IsEmail()
  email: string;

  @IsString()
  @MinLength(8)
  password: string;

  @IsString()
  @MaxLength(50)
  firstName: string;

  @IsString()
  @MaxLength(50)
  lastName: string;

  @IsDateString()
  dateOfBirth: string;

  @IsIn(GENDERS)
  gender: string;

  @IsIn(SEXUAL_ORIENTATIONS)
  sexualOrientation: string;

  @IsOptional()
  @IsString()
  phone?: string;
}
