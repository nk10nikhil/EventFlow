import { Request, Response, NextFunction } from "express";
import { verifyToken } from "../../utils/jwt.js";
import { HttpError } from "../../utils/helpers.js";

export const authMiddleware = (
  req: Request,
  _res: Response,
  next: NextFunction,
) => {
  const auth = req.headers.authorization;
  if (!auth) return next(new HttpError(401, "Missing Authorization"));
  const token = auth.replace("Bearer ", "");
  try {
    const payload = verifyToken(token);
    (req as any).user = payload;
    next();
  } catch (e) {
    next(new HttpError(401, "Invalid token"));
  }
};
