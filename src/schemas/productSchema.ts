import { z } from "zod";

export const createProductSchema = z.object({
  body: z.object({
    name: z.string().min(1, "O nome do produto é obrigatório"),
    description: z.string().nullable().optional(),
    barcode: z.string().nullable().optional(),
    imageUrl: z.string().nullable().optional(),
    price: z.number().int().min(0, "O preço deve ser um número inteiro maior ou igual a 0 (centavos)"),
    categoryId: z.uuid({ error: "ID de categoria inválido" }),
    supermarketId: z.uuid({ error: "ID de supermercado inválido" }).optional(),
  }),
});

export const updateProductSchema = z.object({
  params: z.object({
    id: z.uuid({ error: "ID de produto inválido" }),
  }),
  body: z.object({
    name: z.string().min(1, "O nome do produto é obrigatório").optional(),
    description: z.string().nullable().optional(),
    barcode: z.string().nullable().optional(),
    imageUrl: z.string().nullable().optional(),
    price: z.number().int().min(0, "O preço deve ser um número inteiro maior ou igual a 0 (centavos)").optional(),
    categoryId: z.uuid({ error: "ID de categoria inválido" }).optional(),
  }),
});

export const getProductSchema = z.object({
  params: z.object({
    id: z.uuid({ error: "ID de produto inválido" }),
  }),
});

export const deleteProductSchema = z.object({
  params: z.object({
    id: z.uuid({ error: "ID de produto inválido" }),
  }),
});

export const listProductsSchema = z.object({
  query: z.object({
    supermarketId: z.uuid({ error: "ID de supermercado inválido" }).optional(),
    categoryId: z.uuid({ error: "ID de categoria inválido" }).optional(),
    search: z.string().optional(),
  }),
});
