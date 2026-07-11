import { prisma } from "../../lib/prisma";

interface UpdateSupermarketRequest {
  id: string;
  name?: string;
  cnpj?: string;
  address?: string;
}

export class UpdateSupermarketService {
  async execute({ id, name, cnpj, address }: UpdateSupermarketRequest) {
    const supermarket = await prisma.supermarket.findUnique({
      where: { id },
    });

    if (!supermarket) {
      throw new Error("Supermercado não encontrado");
    }

    if (cnpj && cnpj !== supermarket.cnpj) {
      const cnpjExists = await prisma.supermarket.findUnique({
        where: { cnpj },
      });

      if (cnpjExists) {
        throw new Error("Supermercado com este CNPJ já cadastrado");
      }
    }

    const updatedSupermarket = await prisma.supermarket.update({
      where: { id },
      data: {
        name,
        cnpj,
        address,
      },
    });

    return updatedSupermarket;
  }
}
