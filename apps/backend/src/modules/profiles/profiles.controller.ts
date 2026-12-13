import {
  Controller,
  Get,
  Patch,
  Post,
  Body,
  UseGuards,
  Param,
  Delete,
  Query,
} from "@nestjs/common";
import { ProfilesService } from "./profiles.service";
import { UpdateProfileDto } from "./dto/update-profile.dto";
import { JwtAuthGuard } from "../../common/guards/auth.guard";
import { CurrentUser } from "../../common/decorators/user.decorator";

@Controller("profiles")
@UseGuards(JwtAuthGuard)
export class ProfilesController {
  constructor(private profilesService: ProfilesService) {}

  @Get("me")
  getMyProfile(@CurrentUser() user: any) {
    return this.profilesService.getProfile(user.userId);
  }

  @Patch("me")
  updateMyProfile(@CurrentUser() user: any, @Body() dto: UpdateProfileDto) {
    return this.profilesService.updateProfile(user.userId, dto);
  }

  @Post("photos")
  uploadPhoto(@CurrentUser() user: any, @Body() body: { url: string; thumbnailUrl?: string }) {
    return this.profilesService.uploadPhoto(user.userId, body.url, body.thumbnailUrl);
  }

  @Delete("photos/:photoId")
  deletePhoto(@CurrentUser() user: any, @Param("photoId") photoId: string) {
    return this.profilesService.deletePhoto(user.userId, photoId);
  }

  @Get("discover")
  discover(@Query() filters: any, @CurrentUser() user: any) {
    return this.profilesService.discover(filters, user.userId);
  }
}
