import { body } from "express-validator";

export const registerValidator = [
  body("email").isEmail(),
  body("password").isLength({ min: 6 }),
  body("name").optional().isString(),
];

export const loginValidator = [
  body("email").isEmail(),
  body("password").isLength({ min: 6 }),
];

export const otpRequestValidator = [body("email").isEmail()];
export const otpVerifyValidator = [
  body("email").isEmail(),
  body("otp").isLength({ min: 4, max: 6 }),
];
