import { Request, Response } from "express";
import { GetSupermarketDetailService } from "../../services/supermarket/GetSupermarketDetailService";

export class GetSupermarketDetailController {
  async handle(req: Request, res: Response) {
    const { id } = req.params as { id: string };
    const getSupermarketDetailService = new GetSupermarketDetailService();
    const supermarket = await getSupermarketDetailService.execute({ id });
    return res.json(supermarket);
  }
}

