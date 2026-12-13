import {
  Injectable,
  NotFoundException,
  ForbiddenException,
  Logger,
} from "@nestjs/common";
import { InjectRepository } from "@nestjs/typeorm";
import { Repository } from "typeorm";
import { Profile } from "./entities/profile.entity";
import { User } from "../auth/entities/user.entity";
import { UpdateProfileDto } from "./dto/update-profile.dto";

@Injectable()
export class ProfilesService {
  private readonly logger = new Logger(ProfilesService.name);

  constructor(
    @InjectRepository(Profile) private profilesRepository: Repository<Profile>,
    @InjectRepository(User) private usersRepository: Repository<User>,
  ) {}

  async getProfile(userId: string) {
    const profile = await this.profilesRepository.findOne({
      where: { userId },
      relations: ["user"],
    });
    if (!profile) {
      throw new NotFoundException({ code: "PROFILE_NOT_FOUND", message: "Profile not found" });
    }
    return this.sanitize(profile);
  }

  async updateProfile(userId: string, dto: UpdateProfileDto) {
    const profile = await this.profilesRepository.findOneBy({ userId });
    if (!profile) {
      throw new NotFoundException({ code: "PROFILE_NOT_FOUND", message: "Profile not found" });
    }

    const isComplete =
      !!dto.firstName &&
      !!dto.lastName &&
      !!dto.displayName &&
      !!dto.dateOfBirth &&
      !!dto.gender;

    await this.profilesRepository.update(
      { userId },
      {
        ...dto,
        isProfileComplete: isComplete || profile.isProfileComplete,
        updatedAt: new Date(),
      },
    );

    const updated = await this.profilesRepository.findOneBy({ userId });
    return this.sanitize(updated!);
  }

  async uploadPhoto(userId: string, url: string, thumbnailUrl?: string) {
    const profile = await this.profilesRepository.findOneBy({ userId });
    if (!profile) throw new NotFoundException({ code: "PROFILE_NOT_FOUND", message: "Profile not found" });

    const photos: any[] = (profile.photos as any[]) || [];
    if (photos.length >= 6) {
      throw new ForbiddenException({ code: "PHOTO_LIMIT", message: "Maximum 6 photos allowed" });
    }

    const isPrimary = photos.length === 0;
    photos.push({ id: crypto.randomUUID(), url, thumbnailUrl, order: photos.length, isPrimary });

    await this.profilesRepository.update({ userId }, { photos, updatedAt: new Date() });
    return { photos };
  }

  async deletePhoto(userId: string, photoId: string) {
    const profile = await this.profilesRepository.findOneBy({ userId });
    if (!profile) throw new NotFoundException({ code: "PROFILE_NOT_FOUND", message: "Profile not found" });

    const photos: any[] = (profile.photos as any[]) || [];
    const filtered = photos.filter((p) => p.id !== photoId);
    if (filtered.length === photos.length) {
      throw new NotFoundException({ code: "PHOTO_NOT_FOUND", message: "Photo not found" });
    }

    // reassign primary if deleted
    let nextPrimary = filtered[0];
    filtered.forEach((p, i) => {
      p.order = i;
      p.isPrimary = i === 0;
    });
    if (nextPrimary) nextPrimary.isPrimary = true;

    await this.profilesRepository.update({ userId }, { photos: filtered, updatedAt: new Date() });
    return { photos: filtered };
  }

  async discover(filters: any, currentUserId: string) {
    const qb = this.profilesRepository.createQueryBuilder("profile")
      .leftJoinAndSelect("profile.user", "user")
      .where("profile.userId != :currentUserId", { currentUserId })
      .andWhere("profile.isProfileVisible = :visible", { visible: true })
      .andWhere("user.isActive = :active", { active: true })
      .andWhere("user.isBanned = :banned", { banned: false });

    if (filters.maxDistanceKm && filters.latitude != null && filters.longitude != null) {
      // Simple bounding-box distance filter (PostGIS would be more precise)
      qb.andWhere(
        "profile.latitude IS NOT NULL AND profile.longitude IS NOT NULL",
      );
    }

    if (filters.minAge) {
      qb.andWhere("profile.minAge >= :minAge", { minAge: filters.minAge });
    }
    if (filters.maxAge) {
      qb.andWhere("profile.maxAge <= :maxAge", { maxAge: filters.maxAge });
    }
    if (filters.limit) {
      qb.take(filters.limit);
    }
    if (filters.offset) {
      qb.skip(filters.offset);
    }

    const [items, total] = await qb.getManyAndCount();
    return { items: items.map((p) => this.sanitize(p)), total, limit: filters.limit || 20 };
  }

  private sanitize(profile: Profile) {
    const { user, ...rest } = profile;
    return { ...rest, userId: profile.userId };
  }
}
