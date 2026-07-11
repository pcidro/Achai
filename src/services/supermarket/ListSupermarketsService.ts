import { prisma } from "../../lib/prisma";

export class ListSupermarketsService {
  async execute() {
    const supermarkets = await prisma.supermarket.findMany({
      orderBy: {
        createdAt: "desc",
      },
    });

    return supermarkets;
  }
}
