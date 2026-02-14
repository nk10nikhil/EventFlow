import { Router } from "express";
import { asyncHandler } from "../../utils/helpers.js";
import {
  register,
  login,
  me,
  otpRequest,
  otpVerify,
} from "../controllers/auth.controller.js";
import {
  registerValidator,
  loginValidator,
  otpRequestValidator,
  otpVerifyValidator,
} from "../validators/auth.validator.js";
import { validate } from "../middleware/validate.middleware.js";
import { authMiddleware } from "../middleware/auth.middleware.js";
import { authRateLimiter } from "../middleware/rate-limit.middleware.js";

export const router = Router();

router.post(
  "/register",
  authRateLimiter,
  registerValidator,
  validate,
  asyncHandler(register),
);
router.post(
  "/login",
  authRateLimiter,
  loginValidator,
  validate,
  asyncHandler(login),
);
router.post(
  "/otp/request",
  authRateLimiter,
  otpRequestValidator,
  validate,
  asyncHandler(otpRequest),
);
router.post(
  "/otp/verify",
  authRateLimiter,
  otpVerifyValidator,
  validate,
  asyncHandler(otpVerify),
);
router.get("/me", authMiddleware, asyncHandler(me));
