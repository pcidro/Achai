import { Request, Response } from "express";
import { CreateCategoryService } from "../../services/category/CreateCategoryService";

export class CreateCategoryController {
  async handle(req: Request, res: Response) {
    const userId = req.user_id!;
    const { name, supermarketId } = req.body;

    const createCategoryService = new CreateCategoryService();
    const category = await createCategoryService.execute({
      userId,
      name,
      supermarketId,
    });

    return res.json(category);
  }
}
