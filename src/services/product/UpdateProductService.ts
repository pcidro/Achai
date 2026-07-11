import { prisma } from "../../lib/prisma";

interface UpdateProductRequest {
  userId: string;
  id: string;
  name?: string;
  description?: string | null;
  barcode?: string | null;
  imageUrl?: string | null;
  price?: number;
  categoryId?: string;
}

export class UpdateProductService {
  async execute({
    userId,
    id,
    name,
    description,
    barcode,
    imageUrl,
    price,
    categoryId,
  }: UpdateProductRequest) {
    const user = await prisma.user.findUnique({
      where: { id: userId },
    });

    if (!user) {
      throw new Error("Usuário não encontrado");
    }

    const product = await prisma.product.findUnique({
      where: { id },
    });

    if (!product) {
      throw new Error("Produto não encontrado");
    }

    // Validação de Tenant para administradores locais
    if (
      user.role !== "SUPER_ADMIN" &&
      product.supermarketId !== user.supermarketId
    ) {
      throw new Error("Acesso negado: este produto pertence a outro supermercado");
    }

    // Se estiver atualizando a categoria, validar se ela pertence ao mesmo supermercado do produto
    if (categoryId !== undefined && categoryId !== product.categoryId) {
      const category = await prisma.category.findUnique({
        where: { id: categoryId },
      });

      if (!category) {
        throw new Error("Categoria não encontrada");
      }

      if (category.supermarketId !== product.supermarketId) {
        throw new Error("A categoria selecionada pertence a outro supermercado");
      }
    }

    // Se estiver atualizando o código de barras, validar unicidade no mesmo supermercado
    if (barcode !== undefined && barcode !== product.barcode && barcode !== null && barcode.trim() !== "") {
      const barcodeExists = await prisma.product.findFirst({
        where: {
          supermarketId: product.supermarketId,
          barcode,
          id: { not: id },
        },
      });

      if (barcodeExists) {
        throw new Error(`Já existe outro produto cadastrado com o código de barras "${barcode}" neste supermercado`);
      }
    }

    const updatedProduct = await prisma.product.update({
      where: { id },
      data: {
        name,
        description,
        barcode,
        imageUrl,
        price,
        categoryId,
      },
    });

    return updatedProduct;
  }
}
