import { body, param } from "express-validator";

export const simulationCreateValidator = [
  body("name").isString(),
  body("description").optional().isString(),
  body("config").isObject(),
  body("isPublic").optional().isBoolean(),
];

export const simulationIdParam = [param("id").isString()];
