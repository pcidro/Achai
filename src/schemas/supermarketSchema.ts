import { z } from "zod";

export const createSupermarketSchema = z.object({
  body: z.object({
    name: z.string().min(3, "O nome deve ter pelo menos 3 caracteres"),
    cnpj: z.string().min(14, "O CNPJ deve ter pelo menos 14 caracteres"),
    address: z.string().min(5, "O endereço deve ter pelo menos 5 caracteres"),
  }),
});

export const updateSupermarketSchema = z.object({
  params: z.object({
    id: z.uuid({ error: "ID inválido" }),
  }),
  body: z.object({
    name: z.string().min(3, "O nome deve ter pelo menos 3 caracteres").optional(),
    cnpj: z.string().min(14, "O CNPJ deve ter pelo menos 14 caracteres").optional(),
    address: z.string().min(5, "O endereço deve ter pelo menos 5 caracteres").optional(),
  }),
});

export const getSupermarketSchema = z.object({
  params: z.object({
    id: z.uuid({ error: "ID inválido" }),
  }),
});

export const deleteSupermarketSchema = z.object({
  params: z.object({
    id: z.uuid({ error: "ID inválido" }),
  }),
});
