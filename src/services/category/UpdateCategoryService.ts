import { prisma } from "../../lib/prisma";

interface UpdateCategoryRequest {
  userId: string;
  id: string;
  name?: string;
}

export class UpdateCategoryService {
  async execute({ userId, id, name }: UpdateCategoryRequest) {
    const user = await prisma.user.findUnique({
      where: { id: userId },
    });

    if (!user) {
      throw new Error("Usuário não encontrado");
    }

    const category = await prisma.category.findUnique({
      where: { id },
    });

    if (!category) {
      throw new Error("Categoria não encontrada");
    }

    // Validação de Tenant para administradores locais
    if (
      user.role !== "SUPER_ADMIN" &&
      category.supermarketId !== user.supermarketId
    ) {
      throw new Error(
        "Acesso negado: esta categoria pertence a outro supermercado",
      );
    }

    // Se estiver mudando o nome, verificar unicidade
    if (name !== undefined && name !== category.name) {
      const nameExists = await prisma.category.findUnique({
        where: {
          supermarketId_name: {
            supermarketId: category.supermarketId,
            name,
          },
        },
      });

      if (nameExists) {
        throw new Error(`A categoria "${name}" já existe neste supermercado`);
      }
    }

    const updatedCategory = await prisma.category.update({
      where: { id },
      data: {
        name,
      },
    });

    return updatedCategory;
  }
}
