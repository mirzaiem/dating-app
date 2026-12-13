import { IsString, IsEnum } from "class-validator";

export class LikeDto {
  @IsString()
  targetUserId: string;

  @IsEnum(["like", "dislike", "super_like"])
  action: "like" | "dislike" | "super_like";
}
