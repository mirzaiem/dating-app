import {
  Entity,
  PrimaryGeneratedColumn,
  Column,
  CreateDateColumn,
  UpdateDateColumn,
  DeleteDateColumn,
  OneToOne,
  Index,
} from "typeorm";
import { Exclude } from "class-transformer";
import { Profile } from "../../profiles/entities/profile.entity";

@Entity("users")
export class User {
  @PrimaryGeneratedColumn("uuid")
  id: string;

  @Column({ unique: true })
  @Index()
  email: string;

  @Column({ nullable: true, select: false })
  phone: string | null;

  @Column({ select: false })
  @Exclude()
  passwordHash: string | null;

  @Column({ default: false })
  isEmailVerified: boolean;

  @Column({ default: false })
  isPhoneVerified: boolean;

  @Column({ default: false })
  isTwoFactorEnabled: boolean;

  @Column({ default: false })
  isProfileVerified: boolean;

  @Column({ default: true })
  isActive: boolean;

  @Column({ default: false })
  isBanned: boolean;

  @Column({ nullable: true })
  bannedAt: Date | null;

  @Column({ nullable: true })
  banReason: string | null;

  @Column({ nullable: true })
  lastActiveAt: Date | null;

  @Column({ nullable: true })
  pushToken: string | null;

  @Column({ nullable: true })
  createdAt: Date;

  @CreateDateColumn()
  createdAtColumn: Date;

  @UpdateDateColumn()
  updatedAtColumn: Date;

  @DeleteDateColumn()
  deletedAt: Date | null;

  @OneToOne(() => Profile, (profile) => profile.user)
  profile: Profile;
}
