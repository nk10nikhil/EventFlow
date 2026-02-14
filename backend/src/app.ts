import express from "express";
import cors from "cors";
import helmet from "helmet";
import rateLimit from "express-rate-limit";
import morgan from "morgan";
import { router as authRoutes } from "./api/routes/auth.routes.js";
import { router as simulationRoutes } from "./api/routes/simulations.routes.js";
import { router as templateRoutes } from "./api/routes/templates.routes.js";
import { router as healthRoutes } from "./api/routes/health.routes.js";
import { errorHandler } from "./api/middleware/error.middleware.js";
import { requestIdMiddleware } from "./api/middleware/request-id.middleware.js";

const app = express();

app.use(helmet());
app.use(
  cors({
    origin: process.env.CORS_ORIGIN?.split(",") || "*",
    credentials: true,
  }),
);
app.use(express.json({ limit: "1mb" }));
app.use(morgan("dev"));
app.use(requestIdMiddleware);

const limiter = rateLimit({ windowMs: 60 * 1000, max: 100 });
app.use(limiter);

app.use("/api/auth", authRoutes);
app.use("/api/simulations", simulationRoutes);
app.use("/api/templates", templateRoutes);
app.use("/api/health", healthRoutes);

app.use(errorHandler);

export default app;
