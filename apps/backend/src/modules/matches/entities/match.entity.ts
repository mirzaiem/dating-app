import {
  Entity,
  PrimaryGeneratedColumn,
  Column,
  CreateDateColumn,
  UpdateDateColumn,
  Index,
} from "typeorm";

export type LikeAction = "like" | "dislike" | "super_like";

@Entity("matches")
export class Match {
  @PrimaryGeneratedColumn("uuid")
  id: string;

  @Column()
  @Index()
  userId: string;

  @Column()
  @Index()
  matchedUserId: string;

  @Column({
    type: "enum",
    enum: ["pending", "matched", "unmatched", "blocked"],
    default: "pending",
  })
  status: string;

  @Column({ type: "enum", enum: ["like", "dislike", "super_like"], nullable: true })
  action: LikeAction | null;

  @Column({ nullable: true })
  likedByUserId: string | null;

  @CreateDateColumn()
  createdAt: Date;

  @UpdateDateColumn()
  updatedAt: Date;
}
