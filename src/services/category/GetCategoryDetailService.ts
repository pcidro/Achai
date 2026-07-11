import { prisma } from "../../lib/prisma";

interface GetCategoryDetailRequest {
  userId: string;
  id: string;
}

export class GetCategoryDetailService {
  async execute({ userId, id }: GetCategoryDetailRequest) {
    const user = await prisma.user.findUnique({
      where: { id: userId },
    });

    if (!user) {
      throw new Error("Usuário não encontrado");
    }

    const category = await prisma.category.findUnique({
      where: { id },
    });

    if (!category) {
      throw new Error("Categoria não encontrada");
    }

    // Validação de Tenant para administradores locais
    if (user.role !== "SUPER_ADMIN" && category.supermarketId !== user.supermarketId) {
      throw new Error("Acesso negado: esta categoria pertence a outro supermercado");
    }

    return category;
  }
}
