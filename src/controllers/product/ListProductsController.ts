import { Request, Response } from "express";
import { ListProductsService } from "../../services/product/ListProductsService";

export class ListProductsController {
  async handle(req: Request, res: Response) {
    const userId = req.user_id!;
    const supermarketId = req.query.supermarketId as string | undefined;
    const categoryId = req.query.categoryId as string | undefined;
    const search = req.query.search as string | undefined;

    const listProductsService = new ListProductsService();
    const products = await listProductsService.execute({
      userId,
      supermarketId,
      categoryId,
      search,
    });

    return res.json(products);
  }
}
