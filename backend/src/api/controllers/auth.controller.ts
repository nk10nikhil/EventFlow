import { Request, Response } from "express";
import bcrypt from "bcryptjs";
import { createUser, findUserByEmail } from "../../services/user.service.js";
import { signToken } from "../../utils/jwt.js";
import { HttpError } from "../../utils/helpers.js";
import { prisma } from "../../config/database.js";

export const register = async (req: Request, res: Response) => {
  const { email, password, name } = req.body;
  const existing = await findUserByEmail(email);
  if (existing) throw new HttpError(400, "User exists");
  const user = await createUser(email, password, name);
  const token = signToken({ userId: user.id, email: user.email });
  res.json({ user, token });
};

export const login = async (req: Request, res: Response) => {
  const { email, password } = req.body;
  const user = await findUserByEmail(email);
  if (!user || !user.passwordHash)
    throw new HttpError(401, "Invalid credentials");
  const ok = await bcrypt.compare(password, user.passwordHash);
  if (!ok) throw new HttpError(401, "Invalid credentials");
  const token = signToken({ userId: user.id, email: user.email });
  res.json({ user, token });
};

export const otpRequest = async (req: Request, res: Response) => {
  // Mock OTP send
  res.json({ status: "sent" });
};

export const otpVerify = async (req: Request, res: Response) => {
  const { email } = req.body;
  const user = await prisma.user.findUnique({ where: { email } });
  if (!user) throw new HttpError(404, "User not found");
  const token = signToken({ userId: user.id, email: user.email });
  res.json({ token });
};

export const me = async (req: Request, res: Response) => {
  const userId = (req as any).user?.userId;
  if (!userId) throw new HttpError(401, "Unauthorized");
  const user = await prisma.user.findUnique({ where: { id: userId } });
  res.json({ user });
};
