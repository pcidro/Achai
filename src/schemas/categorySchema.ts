import { z } from "zod";

export const createCategorySchema = z.object({
  body: z.object({
    name: z.string().min(1, "O nome da categoria é obrigatório"),
    supermarketId: z.uuid({ error: "ID de supermercado inválido" }).optional(),
  }),
});

export const updateCategorySchema = z.object({
  params: z.object({
    id: z.uuid({ error: "ID de categoria inválido" }),
  }),
  body: z.object({
    name: z.string().min(1, "O nome da categoria é obrigatório").optional(),
  }),
});

export const getCategorySchema = z.object({
  params: z.object({
    id: z.uuid({ error: "ID de categoria inválido" }),
  }),
});

export const deleteCategorySchema = z.object({
  params: z.object({
    id: z.uuid({ error: "ID de categoria inválido" }),
  }),
});

export const listCategoriesSchema = z.object({
  query: z.object({
    supermarketId: z.uuid({ error: "ID de supermercado inválido" }).optional(),
  }),
});
