import { compare } from "bcryptjs";
import jwt from "jsonwebtoken";
import { prisma } from "../../lib/prisma";

interface AuthUserServiceProps {
  email: string;
  password: string;
}

export class AuthUserService {
  async execute({ email, password }: AuthUserServiceProps) {
    const user = await prisma.user.findFirst({
      where: {
        email: email,
      },
    });
    if (!user) {
      throw new Error("Email ou Senha incorretos");
    }

    const passwordMatch = await compare(password, user.password_hash);

    if (!passwordMatch) {
      throw new Error("Email ou Senha incorretos");
    }

    //Gerar Token JWT

    const token = jwt.sign(
      {
        name: user.name,
        email: user.email,
        role: user.role,
        supermarketId: user.supermarketId,
      },
      process.env.JWT_SECRET as string,
      { subject: user.id, expiresIn: "30d" },
    );
    return {
      id: user.id,
      name: user.name,
      email: user.email,
      role: user.role,
      supermarketId: user.supermarketId,
      token,
    };
  }
}

