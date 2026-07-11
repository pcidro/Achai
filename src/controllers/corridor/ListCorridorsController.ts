import { Request, Response } from "express";
import { ListCorridorsService } from "../../services/corridor/ListCorridorsService";

export class ListCorridorsController {
  async handle(req: Request, res: Response) {
    const userId = req.user_id!;
    const { supermarketId } = req.query as { supermarketId?: string };

    const listCorridorsService = new ListCorridorsService();
    const corridors = await listCorridorsService.execute({
      userId,
      supermarketId,
    });

    return res.json(corridors);
  }
}
