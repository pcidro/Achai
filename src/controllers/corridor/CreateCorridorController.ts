import { Request, Response } from "express";
import { CreateCorridorService } from "../../services/corridor/CreateCorridorService";

export class CreateCorridorController {
  async handle(req: Request, res: Response) {
    const userId = req.user_id!;
    const { name, sequenceOrder, supermarketId } = req.body;

    const createCorridorService = new CreateCorridorService();
    const corridor = await createCorridorService.execute({
      userId,
      name,
      sequenceOrder,
      supermarketId,
    });

    return res.json(corridor);
  }
}
