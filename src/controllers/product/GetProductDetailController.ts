import { Request, Response } from "express";
import { GetProductDetailService } from "../../services/product/GetProductDetailService";

export class GetProductDetailController {
  async handle(req: Request, res: Response) {
    const userId = req.user_id!;
    const { id } = req.params as { id: string };

    const getProductDetailService = new GetProductDetailService();
    const product = await getProductDetailService.execute({
      userId,
      id,
    });

    return res.json(product);
  }
}
