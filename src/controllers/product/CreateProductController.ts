import { Request, Response } from "express";
import { CreateProductService } from "../../services/product/CreateProductService";

export class CreateProductController {
  async handle(req: Request, res: Response) {
    const userId = req.user_id!;
    const {
      name,
      description,
      barcode,
      imageUrl,
      price,
      categoryId,
      supermarketId,
    } = req.body;

    const createProductService = new CreateProductService();
    const product = await createProductService.execute({
      userId,
      name,
      description,
      barcode,
      imageUrl,
      price,
      categoryId,
      supermarketId,
    });

    return res.json(product);
  }
}
