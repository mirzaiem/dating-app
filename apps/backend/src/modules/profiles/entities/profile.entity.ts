import {
  Entity,
  PrimaryGeneratedColumn,
  Column,
  CreateDateColumn,
  UpdateDateColumn,
  OneToOne,
  JoinColumn,
  Index,
} from "typeorm";
import { User } from "../../auth/entities/user.entity";

export type JsonArray = any[];

@Entity("profiles")
export class Profile {
  @PrimaryGeneratedColumn("uuid")
  id: string;

  @Column({ unique: true })
  @Index()
  userId: string;

  @OneToOne(() => User, { onDelete: "CASCADE" })
  @JoinColumn()
  user: User;

  @Column()
  firstName: string;

  @Column()
  lastName: string;

  @Column({ default: "" })
  displayName: string;

  @Column({ nullable: true, default: "" })
  bio: string | null;

  @Column()
  dateOfBirth: Date;

  @Column()
  gender: string;

  @Column({ nullable: true })
  sexualOrientation: string | null;

  @Column({ nullable: true })
  locationCity: string | null;

  @Column({ nullable: true })
  locationRegion: string | null;

  @Column({ nullable: true })
  locationCountry: string | null;

  @Column({ type: "float", nullable: true })
  latitude: number | null;

  @Column({ type: "float", nullable: true })
  longitude: number | null;

  @Column({ type: "float", default: 50 })
  maxDistanceKm: number;

  @Column({ type: "int", default: 18 })
  minAge: number;

  @Column({ type: "int", default: 100 })
  maxAge: number;

  @Column("simple-array", { default: [] })
  lookingForGender: string[];

  @Column("simple-array", { default: [] })
  lookingForOrientation: string[];

  @Column("simple-array", { default: [] })
  relationshipGoals: string[];

  @Column("simple-array", { default: [] })
  interests: string[];

  @Column("simple-array", { default: [] })
  personalityTraits: string[];

  @Column("simple-array", { default: [] })
  lifestyle: string[];

  @Column("simple-json", { default: [] })
  photos: JsonArray;

  @Column("simple-json", { default: [] })
  videos: JsonArray;

  @Column({ default: false })
  isProfileComplete: boolean;

  @Column({ default: true })
  isProfileVisible: boolean;

  @Column({ default: true })
  showAge: boolean;

  @Column({ default: true })
  showDistance: boolean;

  @Column({ default: true })
  showOnlineStatus: boolean;

  @CreateDateColumn()
  createdAt: Date;

  @UpdateDateColumn()
  updatedAt: Date;
}
