import { Router } from "express";
import { asyncHandler } from "../../utils/helpers.js";
import * as ctrl from "../controllers/simulations.controller.js";
import { authMiddleware } from "../middleware/auth.middleware.js";
import {
  simulationCreateValidator,
  simulationIdParam,
} from "../validators/simulation.validator.js";
import { validate } from "../middleware/validate.middleware.js";

export const router = Router();

router.get("/", authMiddleware, asyncHandler(ctrl.list));
router.get("/public", asyncHandler(ctrl.listPublic));
router.get("/:id", asyncHandler(ctrl.getOne));
router.post(
  "/",
  authMiddleware,
  simulationCreateValidator,
  validate,
  asyncHandler(ctrl.create),
);
router.put(
  "/:id",
  authMiddleware,
  simulationIdParam,
  validate,
  asyncHandler(ctrl.update),
);
router.delete(
  "/:id",
  authMiddleware,
  simulationIdParam,
  validate,
  asyncHandler(ctrl.remove),
);
router.post(
  "/:id/start",
  simulationIdParam,
  validate,
  asyncHandler(ctrl.start),
);
router.post("/:id/stop", simulationIdParam, validate, asyncHandler(ctrl.stop));
router.post(
  "/:id/pause",
  simulationIdParam,
  validate,
  asyncHandler(ctrl.pause),
);
router.post(
  "/:id/inject",
  simulationIdParam,
  validate,
  asyncHandler(ctrl.inject),
);
router.post(
  "/:id/failure",
  simulationIdParam,
  validate,
  asyncHandler(ctrl.failure),
);
router.get(
  "/:id/traces",
  simulationIdParam,
  validate,
  asyncHandler(ctrl.traces),
);
router.get(
  "/:id/trace/:traceId",
  simulationIdParam,
  validate,
  asyncHandler(ctrl.trace),
);
