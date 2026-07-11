import { Request, Response } from "express";
import { UpdateProductService } from "../../services/product/UpdateProductService";

export class UpdateProductController {
  async handle(req: Request, res: Response) {
    const userId = req.user_id!;
    const { id } = req.params as { id: string };
    const {
      name,
      description,
      barcode,
      imageUrl,
      price,
      categoryId,
    } = req.body;

    const updateProductService = new UpdateProductService();
    const product = await updateProductService.execute({
      userId,
      id,
      name,
      description,
      barcode,
      imageUrl,
      price,
      categoryId,
    });

    return res.json(product);
  }
}
