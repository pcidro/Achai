import { prisma } from "../../lib/prisma";

interface UpdateCorridorRequest {
  userId: string;
  id: string;
  name?: string;
  sequenceOrder?: number;
}

export class UpdateCorridorService {
  async execute({ userId, id, name, sequenceOrder }: UpdateCorridorRequest) {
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
    if (
      user.role !== "SUPER_ADMIN" &&
      corridor.supermarketId !== user.supermarketId
    ) {
      throw new Error(
        "Acesso negado: este corredor pertence a outro supermercado",
      );
    }

    // Se estiver mudando a ordem física, verificar unicidade
    if (
      sequenceOrder !== undefined &&
      sequenceOrder !== corridor.sequenceOrder
    ) {
      const orderExists = await prisma.corridor.findUnique({
        where: {
          supermarketId_sequenceOrder: {
            supermarketId: corridor.supermarketId,
            sequenceOrder,
          },
        },
      });

      if (orderExists) {
        throw new Error(
          `A ordem de sequência ${sequenceOrder} já está em uso neste supermercado`,
        );
      }
    }

    const updatedCorridor = await prisma.corridor.update({
      where: { id },
      data: {
        name,
        sequenceOrder,
      },
    });

    return updatedCorridor;
  }
}
