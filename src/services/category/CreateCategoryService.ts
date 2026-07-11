import { prisma } from "../../lib/prisma";

interface CreateCategoryRequest {
  userId: string;
  name: string;
  supermarketId?: string;
}

export class CreateCategoryService {
  async execute({ userId, name, supermarketId }: CreateCategoryRequest) {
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

    // Verificar se já existe uma categoria com o mesmo nome para este supermercado
    const categoryExists = await prisma.category.findUnique({
      where: {
        supermarketId_name: {
          supermarketId: targetSupermarketId,
          name,
        },
      },
    });

    if (categoryExists) {
      throw new Error(`A categoria "${name}" já existe neste supermercado`);
    }

    const category = await prisma.category.create({
      data: {
        name,
        supermarketId: targetSupermarketId,
      },
    });

    return category;
  }
}
