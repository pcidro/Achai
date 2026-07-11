import { Request, Response } from "express";
import { CreateSupermarketService } from "../../services/supermarket/CreateSupermarketService";

export class CreateSupermarketController {
  async handle(req: Request, res: Response) {
    const { name, cnpj, address } = req.body;
    const createSupermarketService = new CreateSupermarketService();
    const supermarket = await createSupermarketService.execute({
      name,
      cnpj,
      address,
    });
    return res.json(supermarket);
  }
}
