import {
  Entity,
  PrimaryGeneratedColumn,
  Column,
  CreateDateColumn,
  UpdateDateColumn,
  Index,
} from "typeorm";

export type MessageType = "text" | "image" | "voice";
export type MessageStatus = "sending" | "sent" | "delivered" | "read" | "failed";

@Entity("messages")
export class Message {
  @PrimaryGeneratedColumn("uuid")
  id: string;

  @Column()
  @Index()
  conversationId: string;

  @Column()
  @Index()
  senderId: string;

  @Column()
  @Index()
  receiverId: string;

  @Column({ type: "enum", enum: ["text", "image", "voice"] })
  type: MessageType;

  @Column()
  content: string;

  @Column({ nullable: true })
  mediaUrl: string | null;

  @Column({ nullable: true })
  mediaThumbnailUrl: string | null;

  @Column({ type: "int", nullable: true })
  durationSeconds: number | null;

  @Column({ type: "enum", enum: ["sending", "sent", "delivered", "read", "failed"], default: "sent" })
  status: MessageStatus;

  @Column({ nullable: true })
  readAt: Date | null;

  @CreateDateColumn()
  createdAt: Date;

  @UpdateDateColumn()
  updatedAt: Date;
}
