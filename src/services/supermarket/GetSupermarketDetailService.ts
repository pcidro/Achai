import { prisma } from "../../lib/prisma";

interface GetSupermarketDetailRequest {
  id: string;
}

export class GetSupermarketDetailService {
  async execute({ id }: GetSupermarketDetailRequest) {
    const supermarket = await prisma.supermarket.findUnique({
      where: { id },
      include: {
        corridors: {
          orderBy: {
            sequenceOrder: "asc",
          },
        },
      },
    });

    if (!supermarket) {
      throw new Error("Supermercado não encontrado");
    }

    return supermarket;
  }
}
