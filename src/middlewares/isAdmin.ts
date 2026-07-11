import { NextFunction, Request, Response } from "express";
import { prisma } from "../lib/prisma";

export async function isAdmin(
  req: Request,
  res: Response,
  next: NextFunction
) {
  const userId = req.user_id;

  if (!userId) {
    return res.status(401).json({ error: "Usuário não autenticado" });
  }

  try {
    const user = await prisma.user.findUnique({
      where: { id: userId },
      select: { role: true },
    });

    if (!user) {
      return res.status(404).json({ error: "Usuário não encontrado" });
    }

    if (user.role !== "ADMIN" && user.role !== "SUPER_ADMIN") {
      return res.status(403).json({ error: "Acesso negado: apenas administradores" });
    }

    return next();
  } catch (error) {
    return res.status(500).json({ error: "Erro interno do servidor" });
  }
}
