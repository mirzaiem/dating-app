import {
  Controller,
  Post,
  Get,
  Body,
  UseGuards,
  Delete,
  Param,
} from "@nestjs/common";
import { MatchesService } from "./matches.service";
import { LikeDto } from "./dto/like.dto";
import { JwtAuthGuard } from "../../common/guards/auth.guard";
import { CurrentUser } from "../../common/decorators/user.decorator";

@Controller("matches")
@UseGuards(JwtAuthGuard)
export class MatchesController {
  constructor(private matchesService: MatchesService) {}

  @Post("like")
  like(@Body() dto: LikeDto, @CurrentUser() user: any) {
    return this.matchesService.like(dto, user.userId);
  }

  @Get()
  getMatches(@CurrentUser() user: any) {
    return this.matchesService.getMatches(user.userId);
  }

  @Get("pending-likes")
  getPendingLikes(@CurrentUser() user: any) {
    return this.matchesService.getPendingLikes(user.userId);
  }

  @Delete(":matchedUserId")
  unmatch(@CurrentUser() user: any, @Param("matchedUserId") matchedUserId: string) {
    return this.matchesService.unmatch(user.userId, matchedUserId);
  }
}
