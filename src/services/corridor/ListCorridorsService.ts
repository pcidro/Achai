import { prisma } from "../../lib/prisma";

interface ListCorridorsRequest {
  userId: string;
  supermarketId?: string;
}

export class ListCorridorsService {
  async execute({ userId, supermarketId }: ListCorridorsRequest) {
    const user = await prisma.user.findUnique({
      where: { id: userId },
    });

    if (!user) {
      throw new Error("Usuário não encontrado");
    }

    let targetSupermarketId: string | undefined;

    if (user.role === "SUPER_ADMIN") {
      targetSupermarketId = supermarketId;
    } else {
      if (!user.supermarketId) {
        throw new Error("Este usuário de administração local não está vinculado a um supermercado");
      }
      targetSupermarketId = user.supermarketId;
    }

    const corridors = await prisma.corridor.findMany({
      where: targetSupermarketId ? { supermarketId: targetSupermarketId } : {},
      orderBy: {
        sequenceOrder: "asc",
      },
    });

    return corridors;
  }
}
