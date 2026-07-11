import { prisma } from "../../lib/prisma";

interface ListCategoriesRequest {
  userId: string;
  supermarketId?: string;
}

export class ListCategoriesService {
  async execute({ userId, supermarketId }: ListCategoriesRequest) {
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

    const categories = await prisma.category.findMany({
      where: targetSupermarketId ? { supermarketId: targetSupermarketId } : {},
      orderBy: {
        name: "asc",
      },
    });

    return categories;
  }
}
