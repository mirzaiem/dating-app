import { Injectable, NotFoundException } from "@nestjs/common";
import { InjectRepository } from "@nestjs/typeorm";
import { Repository } from "typeorm";
import { User } from "../auth/entities/user.entity";

@Injectable()
export class UsersService {
  constructor(@InjectRepository(User) private repo: Repository<User>) {}

  async findById(id: string) {
    const user = await this.repo.findOneBy({ id });
    if (!user) throw new NotFoundException({ code: "USER_NOT_FOUND", message: "User not found" });
    const { passwordHash, ...rest } = user;
    return rest;
  }

  async findByEmail(email: string) {
    return this.repo.findOneBy({ email });
  }
}
