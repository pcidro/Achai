import { prisma } from "../../lib/prisma";

interface DeleteCategoryRequest {
  userId: string;
  id: string;
}

export class DeleteCategoryService {
  async execute({ userId, id }: DeleteCategoryRequest) {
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

    await prisma.category.delete({
      where: { id },
    });

    return { message: "Categoria excluída com sucesso" };
  }
}
