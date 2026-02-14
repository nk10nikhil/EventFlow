import { Request, Response, NextFunction } from "express";
import { v4 as uuid } from "uuid";

export const requestIdMiddleware = (
  req: Request,
  res: Response,
  next: NextFunction,
) => {
  const id = req.headers["x-request-id"] || uuid();
  (req as any).requestId = id;
  res.setHeader("x-request-id", String(id));
  next();
};
