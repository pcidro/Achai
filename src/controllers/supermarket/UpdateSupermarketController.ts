import { Request, Response } from "express";
import { UpdateSupermarketService } from "../../services/supermarket/UpdateSupermarketService";

export class UpdateSupermarketController {
  async handle(req: Request, res: Response) {
    const { id } = req.params as { id: string };
    const { name, cnpj, address } = req.body;
    const updateSupermarketService = new UpdateSupermarketService();
    const updatedSupermarket = await updateSupermarketService.execute({
      id,
      name,
      cnpj,
      address,
    });
    return res.json(updatedSupermarket);
  }
}

