import { prisma } from "../config/database.js";
import bcrypt from "bcryptjs";

export const createUser = async (
  email: string,
  password: string,
  name?: string,
) => {
  const passwordHash = await bcrypt.hash(password, 10);
  return prisma.user.create({ data: { email, passwordHash, name } });
};

export const findUserByEmail = (email: string) =>
  prisma.user.findUnique({ where: { email } });
