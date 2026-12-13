import { Test, TestingModule } from "@nestjs/testing";
import { Repository } from "typeorm";
import { getRepositoryToken } from "@nestjs/typeorm";
import { MessagesService } from "./messages.service";
import { Message } from "./entities/message.entity";
import { User } from "../auth/entities/user.entity";
import { SendMessageDto } from "./dto/send-message.dto";

describe("MessagesService", () => {
  let service: MessagesService;
  let msgRepo: Repository<Message>;
  let userRepo: Repository<User>;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      providers: [
        MessagesService,
        { provide: getRepositoryToken(Message), useValue: { findOne: jest.fn(), create: jest.fn(), save: jest.fn(), findAndCount: jest.fn(), update: jest.fn(), find: jest.fn() } },
        { provide: getRepositoryToken(User), useValue: { findOneBy: jest.fn(), find: jest.fn() } },
      ],
    }).compile();
    service = module.get(MessagesService);
    msgRepo = module.get(getRepositoryToken(Message));
    userRepo = module.get(getRepositoryToken(User));
  });

  it("should send a message and derive conversation id", async () => {
    const dto: SendMessageDto = { conversationId: "", receiverId: "u2", type: "text", content: "hi" };
    (userRepo.findOneBy as jest.Mock).mockResolvedValue({ id: "u2", isBanned: false });
    (msgRepo.create as jest.Mock).mockImplementation((m: any) => m);
    (msgRepo.save as jest.Mock).mockImplementation((m: any) => Promise.resolve({ ...m, id: "msg1" }));

    const result = await service.send(dto, "u1");
    expect(result.conversationId).toBe("u1:u2");
    expect(result.senderId).toBe("u1");
  });

  it("should reject message to banned/unknown receiver", async () => {
    const dto: SendMessageDto = { conversationId: "", receiverId: "u2", type: "text", content: "hi" };
    (userRepo.findOneBy as jest.Mock).mockResolvedValue(null);
    await expect(service.send(dto, "u1")).rejects.toThrow();
  });

  it("should mark messages as read", async () => {
    (msgRepo.update as jest.Mock).mockResolvedValue({ raw: [] });
    const result = await service.markAsRead("conv1", "u1");
    expect(result.success).toBe(true);
  });
});
