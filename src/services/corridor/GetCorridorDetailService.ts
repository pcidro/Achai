import { prisma } from "../../lib/prisma";

interface GetCorridorDetailRequest {
  userId: string;
  id: string;
}

export class GetCorridorDetailService {
  async execute({ userId, id }: GetCorridorDetailRequest) {
    const user = await prisma.user.findUnique({
      where: { id: userId },
    });

    if (!user) {
      throw new Error("Usuário não encontrado");
    }

    const corridor = await prisma.corridor.findUnique({
      where: { id },
    });

    if (!corridor) {
      throw new Error("Corredor não encontrado");
    }

    // Validação de Tenant para administradores locais
    if (user.role !== "SUPER_ADMIN" && corridor.supermarketId !== user.supermarketId) {
      throw new Error("Acesso negado: este corredor pertence a outro supermercado");
    }

    return corridor;
  }
}
