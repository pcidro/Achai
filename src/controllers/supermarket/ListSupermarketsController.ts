import { Request, Response } from "express";
import { ListSupermarketsService } from "../../services/supermarket/ListSupermarketsService";

export class ListSupermarketsController {
  async handle(_req: Request, res: Response) {
    const listSupermarketsService = new ListSupermarketsService();
    const supermarkets = await listSupermarketsService.execute();
    return res.json(supermarkets);
  }
}
