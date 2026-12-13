import { MigrationInterface, QueryRunner } from "typeorm";

export class InitialSchema1700000000000 implements MigrationInterface {
  name = "InitialSchema1700000000000";

  public async up(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.query(`
      CREATE TYPE "users_gender_enum" AS ENUM ('male','female','non_binary','prefer_not_to_say','other');
      CREATE TYPE "users_sexual_orientation_enum" AS ENUM ('straight','gay','lesbian','bisexual','pansexual','asexual','queer','questioning','other');

      CREATE TABLE "users" (
        "id" uuid NOT NULL DEFAULT uuid_generate_v4(),
        "email" character varying NOT NULL,
        "phone" character varying,
        "password_hash" character varying,
        "is_email_verified" boolean NOT NULL DEFAULT false,
        "is_phone_verified" boolean NOT NULL DEFAULT false,
        "is_two_factor_enabled" boolean NOT NULL DEFAULT false,
        "is_profile_verified" boolean NOT NULL DEFAULT false,
        "is_active" boolean NOT NULL DEFAULT true,
        "is_banned" boolean NOT NULL DEFAULT false,
        "banned_at" TIMESTAMP,
        "ban_reason" character varying,
        "last_active_at" TIMESTAMP,
        "push_token" character varying,
        "created_at" TIMESTAMP NOT NULL DEFAULT now(),
        "updated_at" TIMESTAMP NOT NULL DEFAULT now(),
        "deleted_at" TIMESTAMP,
        CONSTRAINT "PK_users" PRIMARY KEY ("id")
      );
      CREATE UNIQUE INDEX "IDX_users_email" ON "users" ("email");

      CREATE TABLE "profiles" (
        "id" uuid NOT NULL DEFAULT uuid_generate_v4(),
        "user_id" uuid NOT NULL,
        "first_name" character varying NOT NULL,
        "last_name" character varying NOT NULL,
        "display_name" character varying NOT NULL DEFAULT '',
        "bio" character varying,
        "date_of_birth" TIMESTAMP NOT NULL,
        "gender" character varying NOT NULL,
        "sexual_orientation" character varying,
        "location_city" character varying,
        "location_region" character varying,
        "location_country" character varying,
        "latitude" double precision,
        "longitude" double precision,
        "max_distance_km" double precision NOT NULL DEFAULT 50,
        "min_age" integer NOT NULL DEFAULT 18,
        "max_age" integer NOT NULL DEFAULT 100,
        "looking_for_gender" text[] NOT NULL DEFAULT '{}',
        "looking_for_orientation" text[] NOT NULL DEFAULT '{}',
        "relationship_goals" text[] NOT NULL DEFAULT '{}',
        "interests" text[] NOT NULL DEFAULT '{}',
        "personality_traits" text[] NOT NULL DEFAULT '{}',
        "lifestyle" text[] NOT NULL DEFAULT '{}',
        "photos" json NOT NULL DEFAULT '[]',
        "videos" json NOT NULL DEFAULT '[]',
        "is_profile_complete" boolean NOT NULL DEFAULT false,
        "is_profile_visible" boolean NOT NULL DEFAULT true,
        "show_age" boolean NOT NULL DEFAULT true,
        "show_distance" boolean NOT NULL DEFAULT true,
        "show_online_status" boolean NOT NULL DEFAULT true,
        "created_at" TIMESTAMP NOT NULL DEFAULT now(),
        "updated_at" TIMESTAMP NOT NULL DEFAULT now(),
        CONSTRAINT "PK_profiles" PRIMARY KEY ("id"),
        CONSTRAINT "UQ_profiles_user_id" UNIQUE ("user_id"),
        CONSTRAINT "FK_profiles_user" FOREIGN KEY ("user_id") REFERENCES "users"("id") ON DELETE CASCADE
      );

      CREATE TABLE "matches" (
        "id" uuid NOT NULL DEFAULT uuid_generate_v4(),
        "user_id" uuid NOT NULL,
        "matched_user_id" uuid NOT NULL,
        "status" character varying NOT NULL DEFAULT 'pending',
        "action" character varying,
        "liked_by_user_id" uuid,
        "created_at" TIMESTAMP NOT NULL DEFAULT now(),
        "updated_at" TIMESTAMP NOT NULL DEFAULT now(),
        CONSTRAINT "PK_matches" PRIMARY KEY ("id")
      );

      CREATE TABLE "messages" (
        "id" uuid NOT NULL DEFAULT uuid_generate_v4(),
        "conversation_id" character varying NOT NULL,
        "sender_id" uuid NOT NULL,
        "receiver_id" uuid NOT NULL,
        "type" character varying NOT NULL,
        "content" text NOT NULL,
        "media_url" character varying,
        "media_thumbnail_url" character varying,
        "duration_seconds" integer,
        "status" character varying NOT NULL DEFAULT 'sent',
        "read_at" TIMESTAMP,
        "created_at" TIMESTAMP NOT NULL DEFAULT now(),
        "updated_at" TIMESTAMP NOT NULL DEFAULT now(),
        CONSTRAINT "PK_messages" PRIMARY KEY ("id")
      );

      CREATE INDEX "IDX_messages_conversation_id" ON "messages" ("conversation_id");
      CREATE INDEX "IDX_messages_sender_id" ON "messages" ("sender_id");
      CREATE INDEX "IDX_messages_receiver_id" ON "messages" ("receiver_id");
    `);
  }

  public async down(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.query(`DROP TABLE IF EXISTS "messages"`);
    await queryRunner.query(`DROP TABLE IF EXISTS "matches"`);
    await queryRunner.query(`DROP TABLE IF EXISTS "profiles"`);
    await queryRunner.query(`DROP TABLE IF EXISTS "users"`);
    await queryRunner.query(`DROP TYPE IF EXISTS "users_sexual_orientation_enum"`);
    await queryRunner.query(`DROP TYPE IF EXISTS "users_gender_enum"`);
  }
}
