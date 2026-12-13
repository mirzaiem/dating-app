import { IsString, IsEnum, IsOptional } from "class-validator";

export class SendMessageDto {
  @IsString()
  conversationId: string;

  @IsString()
  receiverId: string;

  @IsEnum(["text", "image", "voice"])
  type: "text" | "image" | "voice";

  @IsString()
  content: string;

  @IsOptional()
  @IsString()
  mediaUrl?: string;

  @IsOptional()
  @IsString()
  mediaThumbnailUrl?: string;

  @IsOptional()
  @IsString()
  durationSeconds?: string;
}
