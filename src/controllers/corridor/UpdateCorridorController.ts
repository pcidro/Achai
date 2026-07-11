import { Request, Response } from "express";
import { UpdateCorridorService } from "../../services/corridor/UpdateCorridorService";

export class UpdateCorridorController {
  async handle(req: Request, res: Response) {
    const userId = req.user_id!;
    const { id } = req.params as { id: string };
    const { name, sequenceOrder } = req.body;

    const updateCorridorService = new UpdateCorridorService();
    const updatedCorridor = await updateCorridorService.execute({
      userId,
      id,
      name,
      sequenceOrder,
    });

    return res.json(updatedCorridor);
  }
}
