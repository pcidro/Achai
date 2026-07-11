import { prisma } from "../../lib/prisma";

interface ListProductsRequest {
  userId: string;
  supermarketId?: string;
  categoryId?: string;
  search?: string;
}

export class ListProductsService {
  async execute({ userId, supermarketId, categoryId, search }: ListProductsRequest) {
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

    const whereClause: any = {};

    if (targetSupermarketId) {
      whereClause.supermarketId = targetSupermarketId;
    }

    if (categoryId) {
      whereClause.categoryId = categoryId;
    }

    if (search && search.trim() !== "") {
      whereClause.OR = [
        { name: { contains: search, mode: "insensitive" } },
        { barcode: { contains: search, mode: "insensitive" } },
      ];
    }

    const products = await prisma.product.findMany({
      where: whereClause,
      include: {
        category: {
          select: {
            id: true,
            name: true,
          },
        },
      },
      orderBy: {
        name: "asc",
      },
    });

    return products;
  }
}
