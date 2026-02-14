import { Router } from "express";
import { asyncHandler } from "../../utils/helpers.js";
import * as ctrl from "../controllers/templates.controller.js";
import { authMiddleware } from "../middleware/auth.middleware.js";

export const router = Router();

router.get("/", asyncHandler(ctrl.list));
router.get("/categories", asyncHandler(ctrl.categories));
router.get("/:id", asyncHandler(ctrl.getOne));
router.post("/", authMiddleware, asyncHandler(ctrl.create));
