import { Request, Response, NextFunction } from "express";
import { HttpError } from "../../utils/helpers.js";
import { logger } from "../../config/logger.js";

export const errorHandler = (
  err: any,
  _req: Request,
  res: Response,
  _next: NextFunction,
) => {
  const status = err instanceof HttpError ? err.status : 500;
  const message = err.message || "Internal Server Error";
  logger.error("Request error", { status, message, stack: err.stack });
  res.status(status).json({ error: message });
};
