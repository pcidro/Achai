import { prisma } from "../../lib/prisma";

interface DeleteSupermarketRequest {
  id: string;
}

export class DeleteSupermarketService {
  async execute({ id }: DeleteSupermarketRequest) {
    const supermarket = await prisma.supermarket.findUnique({
      where: { id },
    });

    if (!supermarket) {
      throw new Error("Supermercado não encontrado");
    }

    await prisma.supermarket.delete({
      where: { id },
    });

    return { message: "Supermercado excluído com sucesso" };
  }
}
