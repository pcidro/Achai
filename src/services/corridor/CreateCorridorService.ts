import { prisma } from "../../lib/prisma";

interface CreateCorridorRequest {
  userId: string;
  name: string;
  sequenceOrder: number;
  supermarketId?: string;
}

export class CreateCorridorService {
  async execute({ userId, name, sequenceOrder, supermarketId }: CreateCorridorRequest) {
    const user = await prisma.user.findUnique({
      where: { id: userId },
    });

    if (!user) {
      throw new Error("Usuário não encontrado");
    }

    let targetSupermarketId: string;

    if (user.role === "SUPER_ADMIN") {
      if (!supermarketId) {
        throw new Error("O campo supermarketId é obrigatório para Super Administradores");
      }
      targetSupermarketId = supermarketId;
    } else {
      if (!user.supermarketId) {
        throw new Error("Este usuário de administração local não está vinculado a um supermercado");
      }
      targetSupermarketId = user.supermarketId;
    }

    // Verificar se o supermercado de destino existe
    const supermarketExists = await prisma.supermarket.findUnique({
      where: { id: targetSupermarketId },
    });

    if (!supermarketExists) {
      throw new Error("Supermercado não encontrado");
    }

    // Verificar se já existe um corredor com a mesma ordem física nesse mercado
    const corridorOrderExists = await prisma.corridor.findUnique({
      where: {
        supermarketId_sequenceOrder: {
          supermarketId: targetSupermarketId,
          sequenceOrder,
        },
      },
    });

    if (corridorOrderExists) {
      throw new Error(`A ordem de sequência ${sequenceOrder} já está em uso neste supermercado`);
    }

    const corridor = await prisma.corridor.create({
      data: {
        name,
        sequenceOrder,
        supermarketId: targetSupermarketId,
      },
    });

    return corridor;
  }
}
