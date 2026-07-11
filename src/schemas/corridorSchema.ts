import { z } from "zod";

export const createCorridorSchema = z.object({
  body: z.object({
    name: z.string().min(1, "O nome do corredor é obrigatório"),
    sequenceOrder: z.number().int().min(1, "A ordem deve ser um número maior que 0"),
    supermarketId: z.uuid({ error: "ID de supermercado inválido" }).optional(),
  }),
});

export const updateCorridorSchema = z.object({
  params: z.object({
    id: z.uuid({ error: "ID de corredor inválido" }),
  }),
  body: z.object({
    name: z.string().min(1, "O nome do corredor é obrigatório").optional(),
    sequenceOrder: z.number().int().min(1, "A ordem deve ser um número maior que 0").optional(),
  }),
});

export const getCorridorSchema = z.object({
  params: z.object({
    id: z.uuid({ error: "ID de corredor inválido" }),
  }),
});

export const deleteCorridorSchema = z.object({
  params: z.object({
    id: z.uuid({ error: "ID de corredor inválido" }),
  }),
});

export const listCorridorsSchema = z.object({
  query: z.object({
    supermarketId: z.uuid({ error: "ID de supermercado inválido" }).optional(),
  }),
});
