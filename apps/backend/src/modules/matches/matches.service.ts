import {
  Injectable,
  NotFoundException,
  BadRequestException,
  Logger,
} from "@nestjs/common";
import { InjectRepository } from "@nestjs/typeorm";
import { Repository } from "typeorm";
import { Match } from "./entities/match.entity";
import { LikeDto } from "./dto/like.dto";
import { Profile } from "../profiles/entities/profile.entity";
import { User } from "../auth/entities/user.entity";

@Injectable()
export class MatchesService {
  private readonly logger = new Logger(MatchesService.name);

  constructor(
    @InjectRepository(Match) private matchesRepository: Repository<Match>,
    @InjectRepository(Profile) private profilesRepository: Repository<Profile>,
    @InjectRepository(User) private usersRepository: Repository<User>,
  ) {}

  async like(dto: LikeDto, currentUserId: string) {
    if (dto.targetUserId === currentUserId) {
      throw new BadRequestException({ code: "SELF_LIKE", message: "Cannot like yourself" });
    }

    const target = await this.usersRepository.findOneBy({ id: dto.targetUserId });
    if (!target || target.isBanned) {
      throw new NotFoundException({ code: "USER_NOT_FOUND", message: "User not found" });
    }

    // Upsert the like/dislike
    let existing = await this.matchesRepository.findOne({
      where: { userId: currentUserId, matchedUserId: dto.targetUserId },
    });

    if (existing) {
      existing.action = dto.action;
      existing.updatedAt = new Date();
      await this.matchesRepository.save(existing);
    } else {
      existing = this.matchesRepository.create({
        userId: currentUserId,
        matchedUserId: dto.targetUserId,
        action: dto.action,
        status: "pending",
      });
      await this.matchesRepository.save(existing);
    }

    let isMatch = false;
    if (dto.action === "like" || dto.action === "super_like") {
      // Check if the target liked the current user back
      const reverse = await this.matchesRepository.findOne({
        where: { userId: dto.targetUserId, matchedUserId: currentUserId },
      });
      if (reverse && (reverse.action === "like" || reverse.action === "super_like")) {
        isMatch = true;
        await this.matchesRepository.update(
          { id: existing.id },
          { status: "matched", likedByUserId: currentUserId },
        );
        await this.matchesRepository.update(
          { userId: dto.targetUserId, matchedUserId: currentUserId },
          { status: "matched", likedByUserId: currentUserId },
        );
      }
    }

    return { matched: isMatch, matchId: existing.id };
  }

  async getMatches(currentUserId: string) {
    const matches = await this.matchesRepository.find({
      order: { updatedAt: "DESC" },
    });

    // Filter properly: status matched and involves current user
    const matched = matches.filter(
      (m) => m.status === "matched" && (m.userId === currentUserId || m.matchedUserId === currentUserId),
    );

    const otherIds = matched.map((m) =>
      m.userId === currentUserId ? m.matchedUserId : m.userId,
    );

    const profiles = await this.profilesRepository.find({
      where: otherIds.map((id) => ({ userId: id })),
      relations: ["user"],
    });

    const profileMap = new Map(profiles.map((p) => [p.userId, p]));

    return matched.map((m) => {
      const otherId = m.userId === currentUserId ? m.matchedUserId : m.userId;
      const profile = profileMap.get(otherId);
      return {
        id: m.id,
        matchedAt: m.updatedAt,
        user: profile ? this.sanitizeProfile(profile) : null,
      };
    });
  }

  async getPendingLikes(currentUserId: string) {
    // Profiles that liked current user but current hasn't decided
    const likes = await this.matchesRepository.find({
      where: { matchedUserId: currentUserId, action: "like", status: "pending" },
    });
    const userIds = likes.map((l) => l.userId);
    const profiles = await this.profilesRepository.find({
      where: userIds.map((id) => ({ userId: id })),
      relations: ["user"],
    });
    return profiles.map((p) => this.sanitizeProfile(p));
  }

  async unmatch(currentUserId: string, matchedUserId: string) {
    await this.matchesRepository.update(
      [
        { userId: currentUserId, matchedUserId },
        { userId: matchedUserId, matchedUserId: currentUserId },
      ],
      { status: "unmatched", updatedAt: new Date() },
    );
    return { success: true };
  }

  private sanitizeProfile(profile: Profile) {
    const { user, ...rest } = profile;
    return { ...rest, userId: profile.userId };
  }
}
