import { Request, Response } from "express";
import { DeleteSupermarketService } from "../../services/supermarket/DeleteSupermarketService";

export class DeleteSupermarketController {
  async handle(req: Request, res: Response) {
    const { id } = req.params as { id: string };
    const deleteSupermarketService = new DeleteSupermarketService();
    const result = await deleteSupermarketService.execute({ id });
    return res.json(result);
  }
}

