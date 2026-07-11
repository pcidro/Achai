import { Request, Response } from "express";
import { DeleteCategoryService } from "../../services/category/DeleteCategoryService";

export class DeleteCategoryController {
  async handle(req: Request, res: Response) {
    const userId = req.user_id!;
    const { id } = req.params as { id: string };

    const deleteCategoryService = new DeleteCategoryService();
    const result = await deleteCategoryService.execute({
      userId,
      id,
    });

    return res.json(result);
  }
}
