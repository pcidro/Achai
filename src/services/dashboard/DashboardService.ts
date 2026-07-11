import { prisma } from "../../lib/prisma";

interface DashboardRequest {
  userId: string;
}

export class DashboardService {
  async execute({ userId }: DashboardRequest) {
    const user = await prisma.user.findUnique({
      where: { id: userId },
      select: {
        id: true,
        name: true,
        email: true,
        role: true,
        createdAt: true,
      },
    });

    if (!user) {
      throw new Error("Usuário não encontrado");
    }

    // Obter estatísticas para exibição no dashboard
    const [totalSupermarkets, totalProducts, totalCategories, totalCorridors] = await Promise.all([
      prisma.supermarket.count(),
      prisma.product.count(),
      prisma.category.count(),
      prisma.corridor.count(),
    ]);

    return {
      user,
      statistics: {
        supermarkets: totalSupermarkets,
        products: totalProducts,
        categories: totalCategories,
        corridors: totalCorridors,
      },
    };
  }
}
