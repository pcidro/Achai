import { prisma } from "../../lib/prisma";
import { hash } from "bcryptjs";
import { ROLE } from "../../generated/prisma/client";

interface CreateUserRequest {
  name: string;
  email: string;
  password: string;
  role?: ROLE;
  supermarketId?: string;
}

export class CreateUserService {
  async execute({
    name,
    email,
    password,
    role,
    supermarketId,
  }: CreateUserRequest) {
    try {
      const hasUserAlready = await prisma.user.findUnique({
        where: { email },
      });

      if (hasUserAlready) {
        throw new Error("Usuário já cadastrado");
      }

      if (supermarketId) {
        const supermarketExists = await prisma.supermarket.findUnique({
          where: { id: supermarketId },
        });

        if (!supermarketExists) {
          throw new Error("Supermercado não encontrado");
        }
      }

      const passwordHash = await hash(password, 8);

      const user = await prisma.user.create({
        data: {
          name,
          email,
          password_hash: passwordHash,
          role,
          supermarketId,
        },
        select: {
          id: true,
          name: true,
          email: true,
          role: true,
          supermarketId: true,
          createdAt: true,
        },
      });

      return user;
    } catch (error) {
      throw error;
    }
  }
}

