import { Request, Response } from "express";
import { DashboardService } from "../../services/dashboard/DashboardService";

export class DashboardController {
  async handle(req: Request, res: Response) {
    const userId = req.user_id;

    if (!userId) {
       return res.status(401).json({ error: "Usuário não autenticado" });
    }

    const dashboardService = new DashboardService();
    const dashboardData = await dashboardService.execute({ userId });

    return res.json(dashboardData);
  }
}
