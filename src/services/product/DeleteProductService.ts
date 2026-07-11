import { prisma } from "../../lib/prisma";

interface DeleteProductRequest {
  userId: string;
  id: string;
}

export class DeleteProductService {
  async execute({ userId, id }: DeleteProductRequest) {
    const user = await prisma.user.findUnique({
      where: { id: userId },
    });

    if (!user) {
      throw new Error("Usuário não encontrado");
    }

    const product = await prisma.product.findUnique({
      where: { id },
    });

    if (!product) {
      throw new Error("Produto não encontrado");
    }

    // Validação de Tenant para administradores locais
    if (user.role !== "SUPER_ADMIN" && product.supermarketId !== user.supermarketId) {
      throw new Error("Acesso negado: este produto pertence a outro supermercado");
    }

    await prisma.product.delete({
      where: { id },
    });

    return { message: "Produto excluído com sucesso" };
  }
}
