import {
  Controller,
  Post,
  Get,
  Body,
  UseGuards,
  Patch,
  Param,
  Query,
} from "@nestjs/common";
import { MessagesService } from "./messages.service";
import { SendMessageDto } from "./dto/send-message.dto";
import { JwtAuthGuard } from "../../common/guards/auth.guard";
import { CurrentUser } from "../../common/decorators/user.decorator";

@Controller("messages")
@UseGuards(JwtAuthGuard)
export class MessagesController {
  constructor(private messagesService: MessagesService) {}

  @Post()
  send(@Body() dto: SendMessageDto, @CurrentUser() user: any) {
    return this.messagesService.send(dto, user.userId);
  }

  @Get("conversation")
  getConversation(
    @CurrentUser() user: any,
    @Query("conversationId") conversationId: string,
    @Query("limit") limit = "50",
    @Query("offset") offset = "0",
  ) {
    return this.messagesService.getConversation(conversationId, user.userId, parseInt(limit, 10), parseInt(offset, 10));
  }

  @Get("conversations")
  getConversations(@CurrentUser() user: any) {
    return this.messagesService.getConversations(user.userId);
  }

  @Patch("read")
  markAsRead(@CurrentUser() user: any, @Body() body: { conversationId: string }) {
    return this.messagesService.markAsRead(body.conversationId, user.userId);
  }
}
