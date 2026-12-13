import { Test, TestingModule } from "@nestjs/testing";
import { Repository } from "typeorm";
import { getRepositoryToken } from "@nestjs/typeorm";
import { ProfilesService } from "./profiles.service";
import { Profile } from "./entities/profile.entity";
import { User } from "../auth/entities/user.entity";
import { UpdateProfileDto } from "./dto/update-profile.dto";

describe("ProfilesService", () => {
  let service: ProfilesService;
  let profileRepo: Repository<Profile>;

  const baseProfile: Profile = {
    id: "p1",
    userId: "u1",
    firstName: "Alice",
    lastName: "Smith",
    displayName: "Alice",
    bio: "Hello",
    dateOfBirth: new Date("1990-01-01"),
    gender: "female",
    sexualOrientation: "straight",
    locationCity: "Toronto",
    locationRegion: "ON",
    locationCountry: "CA",
    latitude: 43.65,
    longitude: -79.38,
    maxDistanceKm: 50,
    minAge: 18,
    maxAge: 100,
    lookingForGender: [],
    lookingForOrientation: [],
    relationshipGoals: [],
    interests: [],
    personalityTraits: [],
    lifestyle: [],
    photos: [],
    videos: [],
    isProfileComplete: true,
    isProfileVisible: true,
    showAge: true,
    showDistance: true,
    showOnlineStatus: true,
    createdAt: new Date(),
    updatedAt: new Date(),
  } as any;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      providers: [
        ProfilesService,
        { provide: getRepositoryToken(Profile), useValue: { findOne: jest.fn(), findOneBy: jest.fn(), update: jest.fn() } },
        { provide: getRepositoryToken(User), useValue: {} },
      ],
    }).compile();
    service = module.get(ProfilesService);
    profileRepo = module.get(getRepositoryToken(Profile));
  });

  it("should return the profile for a user", async () => {
    (profileRepo.findOne as jest.Mock).mockResolvedValue(baseProfile);
    const result = await service.getProfile("u1");
    expect(result.userId).toBe("u1");
    expect(result.displayName).toBe("Alice");
  });

  it("should throw when profile not found", async () => {
    (profileRepo.findOne as jest.Mock).mockResolvedValue(null);
    await expect(service.getProfile("missing")).rejects.toThrow();
  });

  it("should update a profile and mark complete", async () => {
    (profileRepo.findOneBy as jest.Mock).mockResolvedValue(baseProfile);
    (profileRepo.update as jest.Mock).mockResolvedValue({ raw: [] });
    (profileRepo.findOneBy as jest.Mock).mockResolvedValueOnce(baseProfile);

    const dto: UpdateProfileDto = { firstName: "Alice", lastName: "Smith", displayName: "Ali", dateOfBirth: "1990-01-01", gender: "female" };
    const result = await service.updateProfile("u1", dto);
    expect(profileRepo.update).toHaveBeenCalled();
  });

  it("should upload a photo and set first as primary", async () => {
    const profileNoPhotos = { ...baseProfile, photos: [] };
    (profileRepo.findOneBy as jest.Mock).mockResolvedValue(profileNoPhotos);
    (profileRepo.update as jest.Mock).mockResolvedValue({ raw: [] });
    const result = await service.uploadPhoto("u1", "https://example.com/photo.jpg", "https://example.com/thumb.jpg");
    expect(result.photos.length).toBe(1);
    expect(result.photos[0].isPrimary).toBe(true);
  });
});
