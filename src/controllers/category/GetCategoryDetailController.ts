import { Request, Response } from "express";
import { GetCategoryDetailService } from "../../services/category/GetCategoryDetailService";

export class GetCategoryDetailController {
  async handle(req: Request, res: Response) {
    const userId = req.user_id!;
    const { id } = req.params as { id: string };

    const getCategoryDetailService = new GetCategoryDetailService();
    const category = await getCategoryDetailService.execute({
      userId,
      id,
    });

    return res.json(category);
  }
}
