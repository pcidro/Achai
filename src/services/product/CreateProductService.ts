import { prisma } from "../../lib/prisma";

interface CreateProductRequest {
  userId: string;
  name: string;
  description?: string | null;
  barcode?: string | null;
  imageUrl?: string | null;
  price: number;
  categoryId: string;
  supermarketId?: string;
}

export class CreateProductService {
  async execute({
    userId,
    name,
    description,
    barcode,
    imageUrl,
    price,
    categoryId,
    supermarketId,
  }: CreateProductRequest) {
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

    // Verificar se a categoria existe
    const category = await prisma.category.findUnique({
      where: { id: categoryId },
    });

    if (!category) {
      throw new Error("Categoria não encontrada");
    }

    // Garantir que a categoria pertence ao mesmo supermercado
    if (category.supermarketId !== targetSupermarketId) {
      throw new Error("A categoria selecionada pertence a outro supermercado");
    }

    // Se o código de barras for fornecido, verificar unicidade dentro deste supermercado
    if (barcode && barcode.trim() !== "") {
      const barcodeExists = await prisma.product.findFirst({
        where: {
          supermarketId: targetSupermarketId,
          barcode,
        },
      });

      if (barcodeExists) {
        throw new Error(`Já existe um produto cadastrado com o código de barras "${barcode}" neste supermercado`);
      }
    }

    const product = await prisma.product.create({
      data: {
        name,
        description,
        barcode,
        imageUrl,
        price,
        supermarketId: targetSupermarketId,
        categoryId,
      },
    });

    return product;
  }
}
