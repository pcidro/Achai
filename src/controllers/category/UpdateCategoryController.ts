import { Request, Response } from "express";
import { UpdateCategoryService } from "../../services/category/UpdateCategoryService";

export class UpdateCategoryController {
  async handle(req: Request, res: Response) {
    const userId = req.user_id!;
    const { id } = req.params as { id: string };
    const { name } = req.body;

    const updateCategoryService = new UpdateCategoryService();
    const category = await updateCategoryService.execute({
      userId,
      id,
      name,
    });

    return res.json(category);
  }
}
