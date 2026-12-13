import {
  Injectable,
  NotFoundException,
  ForbiddenException,
} from "@nestjs/common";
import { InjectRepository } from "@nestjs/typeorm";
import { Repository } from "typeorm";
import { Message } from "./entities/message.entity";
import { SendMessageDto } from "./dto/send-message.dto";
import { User } from "../auth/entities/user.entity";

@Injectable()
export class MessagesService {
  constructor(
    @InjectRepository(Message)
    private messagesRepository: Repository<Message>,
    @InjectRepository(User) private usersRepository: Repository<User>,
  ) {}

  private conversationIdFor(a: string, b: string): string {
    return [a, b].sort().join(":");
  }

  async send(dto: SendMessageDto, senderId: string) {
    const receiver = await this.usersRepository.findOneBy({ id: dto.receiverId });
    if (!receiver || receiver.isBanned) {
      throw new NotFoundException({ code: "USER_NOT_FOUND", message: "Receiver not found" });
    }

    const conversationId = dto.conversationId || this.conversationIdFor(senderId, dto.receiverId);

    const message = this.messagesRepository.create({
      conversationId,
      senderId,
      receiverId: dto.receiverId,
      type: dto.type,
      content: dto.content,
      mediaUrl: dto.mediaUrl ?? null,
      mediaThumbnailUrl: dto.mediaThumbnailUrl ?? null,
      durationSeconds: dto.durationSeconds ? parseInt(dto.durationSeconds, 10) : null,
      status: "sent",
    });

    await this.messagesRepository.save(message);
    return message;
  }

  async getConversation(conversationId: string, userId: string, limit = 50, offset = 0) {
    // Verify user is a participant
    const participantCheck = await this.messagesRepository.findOne({
      where: { conversationId },
    });
    if (!participantCheck) {
      return { items: [], total: 0 };
    }

    const [items, total] = await this.messagesRepository.findAndCount({
      where: { conversationId },
      order: { createdAt: "DESC" },
      take: limit,
      skip: offset,
    });

    return { items: items.reverse(), total };
  }

  async markAsRead(conversationId: string, readerId: string) {
    await this.messagesRepository.update(
      { conversationId, receiverId: readerId, status: "delivered" },
      { status: "read", readAt: new Date() },
    );
    return { success: true };
  }

  async getConversations(userId: string) {
    const messages = await this.messagesRepository.find({
      where: [{ senderId: userId }, { receiverId: userId }],
      order: { createdAt: "DESC" },
    });

    const byConversation = new Map<string, Message>();
    for (const m of messages) {
      if (!byConversation.has(m.conversationId)) {
        byConversation.set(m.conversationId, m);
      }
    }

    const otherIds = Array.from(byConversation.values()).map((m) =>
      m.senderId === userId ? m.receiverId : m.senderId,
    );

    const users = await this.usersRepository.find({
      where: otherIds.map((id) => ({ id })),
    });
    const userMap = new Map(users.map((u) => [u.id, u]));

    return Array.from(byConversation.values()).map((m) => {
      const otherId = m.senderId === userId ? m.receiverId : m.senderId;
      const other = userMap.get(otherId);
      return {
        conversationId: m.conversationId,
        otherUserId: otherId,
        otherUser: other ? { id: other.id, email: other.email } : null,
        lastMessage: {
          id: m.id,
          content: m.content,
          type: m.type,
          status: m.status,
          createdAt: m.createdAt,
          senderId: m.senderId,
        },
        updatedAt: m.updatedAt,
      };
    });
  }
}
