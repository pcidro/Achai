import { Request, Response } from "express";
import { DeleteCorridorService } from "../../services/corridor/DeleteCorridorService";

export class DeleteCorridorController {
  async handle(req: Request, res: Response) {
    const userId = req.user_id!;
    const { id } = req.params as { id: string };

    const deleteCorridorService = new DeleteCorridorService();
    const result = await deleteCorridorService.execute({
      userId,
      id,
    });

    return res.json(result);
  }
}
