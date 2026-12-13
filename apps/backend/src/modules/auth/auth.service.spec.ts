import { Test, TestingModule } from "@nestjs/testing";
import { Repository } from "typeorm";
import { getRepositoryToken } from "@nestjs/typeorm";
import { JwtService } from "@nestjs/jwt";
import { ConfigService } from "@nestjs/config";
import { AuthService } from "./auth.service";
import { User } from "./entities/user.entity";
import { RegisterDto } from "./dto/register.dto";
import { LoginDto } from "./dto/login.dto";
import * as bcrypt from "bcryptjs";

jest.mock("bcryptjs", () => ({
  hash: jest.fn(async (p: string) => `hash_${p}`),
  compare: jest.fn(async (plain: string, hash: string) => `hash_${plain}` === hash),
}));

describe("AuthService", () => {
  let service: AuthService;
  let repo: Repository<User>;

  const mockUser: User = {
    id: "u1",
    email: "alice@example.com",
    passwordHash: "hash_password123",
    phone: null,
    isEmailVerified: false,
    isPhoneVerified: false,
    isTwoFactorEnabled: false,
    isProfileVerified: false,
    isActive: true,
    isBanned: false,
    bannedAt: null,
    banReason: null,
    lastActiveAt: null,
    pushToken: null,
    createdAt: new Date(),
    updatedAt: new Date(),
    deletedAt: null,
  } as any;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      providers: [
        AuthService,
        { provide: getRepositoryToken(User), useValue: { findOne: jest.fn(), create: jest.fn(), save: jest.fn(), update: jest.fn() } },
        { provide: JwtService, useValue: { sign: jest.fn((payload: any) => `token_${payload.sub}`) } },
        { provide: ConfigService, useValue: { get: (key: string, def?: any) => ({ "bcrypt.saltRounds": 12, "jwt.accessSecret": "secret", "jwt.refreshSecret": "refresh", "jwt.accessExpiration": "15m", "jwt.refreshExpiration": "7d" }[key] ?? def) } },
      ],
    }).compile();

    service = module.get(AuthService);
    repo = module.get(getRepositoryToken(User));
  });

  it("should register a new user and return tokens", async () => {
    const dto: RegisterDto = {
      email: "new@example.com",
      password: "password123",
      firstName: "New",
      lastName: "User",
      dateOfBirth: "1990-01-01",
      gender: "female",
      sexualOrientation: "straight",
    };
    (repo.findOne as jest.Mock).mockResolvedValue(null);
    (repo.create as jest.Mock).mockReturnValue({ ...dto, id: "u2", passwordHash: "hash_password123" });
    (repo.save as jest.Mock).mockResolvedValue({ ...dto, id: "u2", passwordHash: "hash_password123" });

    const result = await service.register(dto);
    expect(result.accessToken).toBeDefined();
    expect(result.refreshToken).toBeDefined();
    expect(result.user.email).toBe("new@example.com");
    expect(repo.create).toHaveBeenCalled();
  });

  it("should throw on duplicate email", async () => {
    (repo.findOne as jest.Mock).mockResolvedValue(mockUser);
    await expect(service.register({ email: "alice@example.com", password: "p", firstName: "f", lastName: "l", dateOfBirth: "1990-01-01", gender: "male", sexualOrientation: "straight" })).rejects.toThrow();
  });

  it("should login with correct credentials", async () => {
    const dto: LoginDto = { email: "alice@example.com", password: "password123" };
    (repo.findOne as jest.Mock).mockResolvedValue(mockUser);
    const result = await service.login(dto);
    expect(result.accessToken).toBeDefined();
    expect(bcrypt.compare).toHaveBeenCalledWith("password123", "hash_password123");
  });

  it("should reject wrong password", async () => {
    (repo.findOne as jest.Mock).mockResolvedValue(mockUser);
    await expect(service.login({ email: "alice@example.com", password: "wrong" })).rejects.toThrow();
  });
});
