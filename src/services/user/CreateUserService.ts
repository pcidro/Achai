import { prisma } from "../../lib/prisma";
import { hash } from "bcryptjs";

export class CreateUserService {
  async execute({
    name,
    email,
    password,
  }: {
    name: string;
    email: string;
    password: string;
  }) {
    try {
      const hasUserAlready = await prisma.user.findUnique({
        where: { email },
      });

      if (hasUserAlready) {
        throw new Error("Usuário já cadastrado");
      }

      const passwordHash = await hash(password, 8);

      const user = await prisma.user.create({
        data: {
          name,
          email,
          password_hash: passwordHash,
        },
        select: {
          id: true,
          name: true,
          email: true,
          role: true,
          createdAt: true,
        },
      });

      return user;
    } catch (error) {
      throw error;
    }
  }
}
