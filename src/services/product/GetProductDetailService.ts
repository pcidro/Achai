import { prisma } from "../../lib/prisma";

interface GetProductDetailRequest {
  userId: string;
  id: string;
}

export class GetProductDetailService {
  async execute({ userId, id }: GetProductDetailRequest) {
    const user = await prisma.user.findUnique({
      where: { id: userId },
    });

    if (!user) {
      throw new Error("Usuário não encontrado");
    }

    const product = await prisma.product.findUnique({
      where: { id },
      include: {
        category: {
          select: {
            id: true,
            name: true,
          },
        },
      },
    });

    if (!product) {
      throw new Error("Produto não encontrado");
    }

    // Validação de Tenant para administradores locais
    if (user.role !== "SUPER_ADMIN" && product.supermarketId !== user.supermarketId) {
      throw new Error("Acesso negado: este produto pertence a outro supermercado");
    }

    return product;
  }
}
