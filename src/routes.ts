import { Router } from "express";
import { CreateUserController } from "./controllers/user/CreateUserController";
import { validateSchema } from "./middlewares/validateSchema";
import { createUserSchema } from "./schemas/userSchema";
import { authUserSchema } from "./schemas/authUserSchema";
import { AuthUserController } from "./controllers/user/AuthUserController";
const router = Router();

router.post(
  "/users",
  validateSchema(createUserSchema),
  new CreateUserController().handle,
);

router.post(
  "/login",
  validateSchema(authUserSchema),
  new AuthUserController().handle,
);

export { router };
