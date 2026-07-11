import { prisma } from "../../lib/prisma";

interface ListPublicProductsRequest {
  supermarketId?: string;
  categoryId?: string;
  search?: string;
}

export class ListPublicProductsService {
  async execute({ supermarketId, categoryId, search }: ListPublicProductsRequest) {
    const whereClause: Record<string, unknown> = {};

    if (supermarketId) {
      whereClause.supermarketId = supermarketId;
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
