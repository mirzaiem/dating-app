import {
  Injectable,
  UnauthorizedException,
  ConflictException,
  Logger,
} from "@nestjs/common";
import { JwtService } from "@nestjs/jwt";
import { InjectRepository } from "@nestjs/typeorm";
import { Repository } from "typeorm";
import * as bcrypt from "bcryptjs";
import { v4 as uuidv4 } from "uuid";
import { User } from "./entities/user.entity";
import { RegisterDto } from "./dto/register.dto";
import { LoginDto } from "./dto/login.dto";
import { ConfigService } from "@nestjs/config";
import { JwtPayload } from "@dating/shared";

@Injectable()
export class AuthService {
  private readonly logger = new Logger(AuthService.name);

  constructor(
    @InjectRepository(User) private usersRepository: Repository<User>,
    private jwtService: JwtService,
    private config: ConfigService,
  ) {}

  async register(dto: RegisterDto) {
    const existing = await this.usersRepository.findOne({
      where: { email: dto.email },
    });
    if (existing) {
      throw new ConflictException({ code: "EMAIL_EXISTS", message: "Email already registered" });
    }

    const saltRounds = this.config.get("bcrypt.saltRounds", 12);
    const passwordHash = await bcrypt.hash(dto.password, saltRounds);

    const user = this.usersRepository.create({
      email: dto.email,
      passwordHash,
      phone: dto.phone ?? null,
    });

    await this.usersRepository.save(user);

    const tokens = await this.generateTokens(user.id, user.email);
    return { user: this.sanitize(user), ...tokens };
  }

  async login(dto: LoginDto) {
    const user = await this.usersRepository.findOne({ where: { email: dto.email } });
    if (!user || !user.passwordHash) {
      throw new UnauthorizedException({ code: "INVALID_CREDENTIALS", message: "Invalid email or password" });
    }

    const isMatch = await bcrypt.compare(dto.password, user.passwordHash);
    if (!isMatch) {
      throw new UnauthorizedException({ code: "INVALID_CREDENTIALS", message: "Invalid email or password" });
    }

    if (user.isBanned) {
      throw new UnauthorizedException({ code: "ACCOUNT_BANNED", message: "Account has been banned" });
    }

    await this.usersRepository.update(user.id, { lastActiveAt: new Date() });

    const tokens = await this.generateTokens(user.id, user.email);
    return { user: this.sanitize(user), ...tokens };
  }

  async refresh(refreshToken: string) {
    try {
      const payload = this.jwtService.verify<JwtPayload & { type: string }>(refreshToken, {
        secret: this.config.get("jwt.refreshSecret"),
      });
      if (payload.type !== "refresh") {
        throw new UnauthorizedException({ code: "INVALID_TOKEN", message: "Invalid token type" });
      }
      const user = await this.usersRepository.findOneBy({ id: payload.sub });
      if (!user || !user.isActive) {
        throw new UnauthorizedException({ code: "USER_NOT_FOUND", message: "User not found or inactive" });
      }
      return this.generateTokens(user.id, user.email);
    } catch (err) {
      throw new UnauthorizedException({ code: "INVALID_TOKEN", message: "Invalid or expired refresh token" });
    }
  }

  async logout(userId: string) {
    const user = await this.usersRepository.findOneBy({ id: userId });
    if (user) {
      await this.usersRepository.update(userId, { pushToken: null });
    }
    return { success: true };
  }

  async forgotPassword(email: string) {
    const user = await this.usersRepository.findOneBy({ email });
    if (!user) return { success: true };
    const resetToken = uuidv4();
    await this.usersRepository.update(user.id, {
      // In production store hashed reset token + expiry in Redis/DB
    });
    this.logger.log(`Password reset token for ${email}: ${resetToken}`);
    return { success: true };
  }

  async resetPassword(token: string, password: string) {
    // In production verify token against stored hash
    throw new UnauthorizedException({ code: "NOT_IMPLEMENTED", message: "Token-based reset requires stored reset token" });
  }

  async validateUser(email: string, password: string): Promise<User | null> {
    const user = await this.usersRepository.findOne({ where: { email } });
    if (!user || !user.passwordHash) return null;
    const isMatch = await bcrypt.compare(password, user.passwordHash);
    return isMatch ? user : null;
  }

  private async generateTokens(userId: string, email: string) {
    const accessToken = this.jwtService.sign(
      { sub: userId, email, type: "access" },
      { secret: this.config.get("jwt.accessSecret"), expiresIn: this.config.get("jwt.accessExpiration") },
    );
    const refreshToken = this.jwtService.sign(
      { sub: userId, email, type: "refresh" },
      { secret: this.config.get("jwt.refreshSecret"), expiresIn: this.config.get("jwt.refreshExpiration") },
    );
    return { accessToken, refreshToken };
  }

  private sanitize(user: User) {
    const { passwordHash, ...rest } = user;
    return rest;
  }
}
