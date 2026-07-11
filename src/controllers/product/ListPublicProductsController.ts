import { Request, Response } from "express";
import { ListPublicProductsService } from "../../services/product/ListPublicProductsService";

export class ListPublicProductsController {
  async handle(req: Request, res: Response) {
    const supermarketId = req.query.supermarketId as string | undefined;
    const categoryId = req.query.categoryId as string | undefined;
    const search = req.query.search as string | undefined;

    const listPublicProductsService = new ListPublicProductsService();
    const products = await listPublicProductsService.execute({
      supermarketId,
      categoryId,
      search,
    });

    return res.json(products);
  }
}
