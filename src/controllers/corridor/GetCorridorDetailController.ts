import { Request, Response } from "express";
import { GetCorridorDetailService } from "../../services/corridor/GetCorridorDetailService";

export class GetCorridorDetailController {
  async handle(req: Request, res: Response) {
    const userId = req.user_id!;
    const { id } = req.params as { id: string };

    const getCorridorDetailService = new GetCorridorDetailService();
    const corridor = await getCorridorDetailService.execute({
      userId,
      id,
    });

    return res.json(corridor);
  }
}
