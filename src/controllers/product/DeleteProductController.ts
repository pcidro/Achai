import { Request, Response } from "express";
import { DeleteProductService } from "../../services/product/DeleteProductService";

export class DeleteProductController {
  async handle(req: Request, res: Response) {
    const userId = req.user_id!;
    const { id } = req.params as { id: string };

    const deleteProductService = new DeleteProductService();
    const result = await deleteProductService.execute({
      userId,
      id,
    });

    return res.json(result);
  }
}
