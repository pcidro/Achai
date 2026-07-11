import { Request, Response } from "express";
import { ListCategoriesService } from "../../services/category/ListCategoriesService";

export class ListCategoriesController {
  async handle(req: Request, res: Response) {
    const userId = req.user_id!;
    const supermarketId = req.query.supermarketId as string | undefined;

    const listCategoriesService = new ListCategoriesService();
    const categories = await listCategoriesService.execute({
      userId,
      supermarketId,
    });

    return res.json(categories);
  }
}
