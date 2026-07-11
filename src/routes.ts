import { Router } from "express";
import { CreateUserController } from "./controllers/user/CreateUserController";
import { validateSchema } from "./middlewares/validateSchema";
import { createUserSchema } from "./schemas/userSchema";
import { authUserSchema } from "./schemas/authUserSchema";
import { AuthUserController } from "./controllers/user/AuthUserController";
import { isAuthenticated } from "./middlewares/isAuthenticated";
import { isAdmin } from "./middlewares/isAdmin";
import { isSuperAdmin } from "./middlewares/isSuperAdmin";
import { DashboardController } from "./controllers/dashboard/DashboardController";

// Supermarket imports
import {
  createSupermarketSchema,
  updateSupermarketSchema,
  getSupermarketSchema,
  deleteSupermarketSchema,
} from "./schemas/supermarketSchema";
import { CreateSupermarketController } from "./controllers/supermarket/CreateSupermarketController";
import { ListSupermarketsController } from "./controllers/supermarket/ListSupermarketsController";
import { GetSupermarketDetailController } from "./controllers/supermarket/GetSupermarketDetailController";
import { UpdateSupermarketController } from "./controllers/supermarket/UpdateSupermarketController";
import { DeleteSupermarketController } from "./controllers/supermarket/DeleteSupermarketController";

// Corridor imports
import {
  createCorridorSchema,
  updateCorridorSchema,
  getCorridorSchema,
  deleteCorridorSchema,
  listCorridorsSchema,
} from "./schemas/corridorSchema";
import { CreateCorridorController } from "./controllers/corridor/CreateCorridorController";
import { ListCorridorsController } from "./controllers/corridor/ListCorridorsController";
import { GetCorridorDetailController } from "./controllers/corridor/GetCorridorDetailController";
import { UpdateCorridorController } from "./controllers/corridor/UpdateCorridorController";
import { DeleteCorridorController } from "./controllers/corridor/DeleteCorridorController";

// Category imports
import {
  createCategorySchema,
  updateCategorySchema,
  getCategorySchema,
  deleteCategorySchema,
  listCategoriesSchema,
} from "./schemas/categorySchema";
import { CreateCategoryController } from "./controllers/category/CreateCategoryController";
import { ListCategoriesController } from "./controllers/category/ListCategoriesController";
import { GetCategoryDetailController } from "./controllers/category/GetCategoryDetailController";
import { UpdateCategoryController } from "./controllers/category/UpdateCategoryController";
import { DeleteCategoryController } from "./controllers/category/DeleteCategoryController";

// Product imports
import {
  createProductSchema,
  updateProductSchema,
  getProductSchema,
  deleteProductSchema,
  listProductsSchema,
} from "./schemas/productSchema";
import { CreateProductController } from "./controllers/product/CreateProductController";
import { ListProductsController } from "./controllers/product/ListProductsController";
import { GetProductDetailController } from "./controllers/product/GetProductDetailController";
import { UpdateProductController } from "./controllers/product/UpdateProductController";
import { DeleteProductController } from "./controllers/product/DeleteProductController";
import { ListPublicProductsController } from "./controllers/product/ListPublicProductsController";

const router = Router();

// User routes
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

router.get(
  "/dashboard",
  isAuthenticated,
  isAdmin,
  new DashboardController().handle,
);

// Supermarket routes
router.post(
  "/supermarkets",
  isAuthenticated,
  isSuperAdmin,
  validateSchema(createSupermarketSchema),
  new CreateSupermarketController().handle,
);

router.get(
  "/supermarkets",
  isAuthenticated,
  isSuperAdmin,
  new ListSupermarketsController().handle,
);

router.get(
  "/supermarkets/:id",
  validateSchema(getSupermarketSchema),
  new GetSupermarketDetailController().handle,
);

router.put(
  "/supermarkets/:id",
  isAuthenticated,
  isAdmin,
  validateSchema(updateSupermarketSchema),
  new UpdateSupermarketController().handle,
);

router.delete(
  "/supermarkets/:id",
  isAuthenticated,
  isSuperAdmin,
  validateSchema(deleteSupermarketSchema),
  new DeleteSupermarketController().handle,
);

// Corridor routes
router.post(
  "/corridors",
  isAuthenticated,
  isAdmin,
  validateSchema(createCorridorSchema),
  new CreateCorridorController().handle,
);

router.get(
  "/corridors",
  isAuthenticated,
  isAdmin,
  validateSchema(listCorridorsSchema),
  new ListCorridorsController().handle,
);

router.get(
  "/corridors/:id",
  isAuthenticated,
  isAdmin,
  validateSchema(getCorridorSchema),
  new GetCorridorDetailController().handle,
);

router.put(
  "/corridors/:id",
  isAuthenticated,
  isAdmin,
  validateSchema(updateCorridorSchema),
  new UpdateCorridorController().handle,
);

router.delete(
  "/corridors/:id",
  isAuthenticated,
  isAdmin,
  validateSchema(deleteCorridorSchema),
  new DeleteCorridorController().handle,
);

// Category routes
router.post(
  "/categories",
  isAuthenticated,
  isAdmin,
  validateSchema(createCategorySchema),
  new CreateCategoryController().handle,
);

router.get(
  "/categories",
  isAuthenticated,
  isAdmin,
  validateSchema(listCategoriesSchema),
  new ListCategoriesController().handle,
);

router.get(
  "/categories/:id",
  isAuthenticated,
  isAdmin,
  validateSchema(getCategorySchema),
  new GetCategoryDetailController().handle,
);

router.put(
  "/categories/:id",
  isAuthenticated,
  isAdmin,
  validateSchema(updateCategorySchema),
  new UpdateCategoryController().handle,
);

router.delete(
  "/categories/:id",
  isAuthenticated,
  isAdmin,
  validateSchema(deleteCategorySchema),
  new DeleteCategoryController().handle,
);

// Product routes
router.post(
  "/products",
  isAuthenticated,
  isAdmin,
  validateSchema(createProductSchema),
  new CreateProductController().handle,
);

router.get(
  "/products",
  isAuthenticated,
  isAdmin,
  validateSchema(listProductsSchema),
  new ListProductsController().handle,
);

router.get(
  "/products/:id",
  isAuthenticated,
  isAdmin,
  validateSchema(getProductSchema),
  new GetProductDetailController().handle,
);

router.put(
  "/products/:id",
  isAuthenticated,
  isAdmin,
  validateSchema(updateProductSchema),
  new UpdateProductController().handle,
);

router.delete(
  "/products/:id",
  isAuthenticated,
  isAdmin,
  validateSchema(deleteProductSchema),
  new DeleteProductController().handle,
);

// Public routes — no authentication required (customer-facing frontend)
router.get(
  "/public/products",
  new ListPublicProductsController().handle,
);

export { router };




