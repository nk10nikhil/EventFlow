import jwt, { Secret, SignOptions } from "jsonwebtoken";
import { TOKEN_EXPIRY } from "./constants.js";

const secret: Secret = process.env.JWT_SECRET || "dev-secret";

const signOptions: SignOptions = {
  expiresIn: (TOKEN_EXPIRY ?? "7d") as SignOptions["expiresIn"],
};

export interface JwtPayload {
  userId: string;
  email: string;
}

export const signToken = (payload: JwtPayload) =>
  jwt.sign(payload, secret, signOptions);
export const verifyToken = (token: string) =>
  jwt.verify(token, secret) as JwtPayload;
