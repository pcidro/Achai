import { prisma } from "../../lib/prisma";

interface CreateSupermarketRequest {
  name: string;
  cnpj: string;
  address: string;
}

export class CreateSupermarketService {
  async execute({ name, cnpj, address }: CreateSupermarketRequest) {
    const supermarketExists = await prisma.supermarket.findUnique({
      where: { cnpj },
    });

    if (supermarketExists) {
      throw new Error("Supermercado com este CNPJ já cadastrado");
    }

    const supermarket = await prisma.supermarket.create({
      data: {
        name,
        cnpj,
        address,
      },
    });

    return supermarket;
  }
}
