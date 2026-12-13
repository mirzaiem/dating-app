import { Test, TestingModule } from "@nestjs/testing";
import { Repository } from "typeorm";
import { getRepositoryToken } from "@nestjs/typeorm";
import { MatchesService } from "./matches.service";
import { Match } from "./entities/match.entity";
import { Profile } from "../profiles/entities/profile.entity";
import { User } from "../auth/entities/user.entity";
import { LikeDto } from "./dto/like.dto";

describe("MatchesService", () => {
  let service: MatchesService;
  let matchRepo: Repository<Match>;
  let userRepo: Repository<User>;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      providers: [
        MatchesService,
        { provide: getRepositoryToken(Match), useValue: { findOne: jest.fn(), create: jest.fn(), save: jest.fn(), update: jest.fn(), find: jest.fn() } },
        { provide: getRepositoryToken(Profile), useValue: { find: jest.fn(), findOneBy: jest.fn() } },
        { provide: getRepositoryToken(User), useValue: { findOneBy: jest.fn() } },
      ],
    }).compile();
    service = module.get(MatchesService);
    matchRepo = module.get(getRepositoryToken(Match));
    userRepo = module.get(getRepositoryToken(User));
  });

  it("should create a like and return not matched when no reciprocal like", async () => {
    const dto: LikeDto = { targetUserId: "u2", action: "like" };
    (userRepo.findOneBy as jest.Mock).mockResolvedValue({ id: "u2", isBanned: false });
    (matchRepo.findOne as jest.Mock).mockResolvedValue(null);
    (matchRepo.create as jest.Mock).mockImplementation((m: any) => m);
    (matchRepo.save as jest.Mock).mockImplementation((m: any) => Promise.resolve({ ...m, id: "m1" }));
    (matchRepo.findOne as jest.Mock).mockResolvedValueOnce(null).mockResolvedValueOnce(null);

    const result = await service.like(dto, "u1");
    expect(result.matched).toBe(false);
    expect(matchRepo.save).toHaveBeenCalled();
  });

  it("should detect a mutual match", async () => {
    const dto: LikeDto = { targetUserId: "u2", action: "like" };
    (userRepo.findOneBy as jest.Mock).mockResolvedValue({ id: "u2", isBanned: false });
    (matchRepo.findOne as jest.Mock).mockResolvedValue(null);
    (matchRepo.create as jest.Mock).mockImplementation((m: any) => m);
    (matchRepo.save as jest.Mock).mockImplementation((m: any) => Promise.resolve({ ...m, id: "m1", userId: "u1", matchedUserId: "u2", action: "like" }));
    // first findOne (existing) -> null; second findOne (reverse like) -> a like from u2 to u1
    (matchRepo.findOne as jest.Mock).mockResolvedValueOnce(null).mockResolvedValueOnce({ userId: "u2", matchedUserId: "u1", action: "like" });

    const result = await service.like(dto, "u1");
    expect(result.matched).toBe(true);
  });

  it("should not allow liking yourself", async () => {
    await expect(service.like({ targetUserId: "u1", action: "like" } as any, "u1")).rejects.toThrow();
  });
});
