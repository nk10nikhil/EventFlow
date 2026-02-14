import { Request, Response } from "express";
import {
  createSimulation,
  listSimulations,
  listPublicSimulations,
  getSimulation,
  updateSimulation,
  deleteSimulation,
  startSimulation,
  stopSimulation,
  pauseSimulation,
  injectEvent,
  injectFailure,
  tracesFor,
} from "../../services/simulation.service.js";
import { HttpError } from "../../utils/helpers.js";

export const create = async (req: Request, res: Response) => {
  const userId = (req as any).user?.userId;
  const simulation = await createSimulation({ ...req.body, userId });
  res.json(simulation);
};

export const list = async (req: Request, res: Response) => {
  const userId = (req as any).user?.userId;
  const sims = await listSimulations(userId);
  res.json(sims);
};

export const listPublic = async (_req: Request, res: Response) => {
  const sims = await listPublicSimulations();
  res.json(sims);
};

export const getOne = async (req: Request, res: Response) => {
  const sim = await getSimulation(req.params.id);
  if (!sim) throw new HttpError(404, "Not found");
  res.json(sim);
};

export const update = async (req: Request, res: Response) => {
  const sim = await updateSimulation(req.params.id, req.body);
  res.json(sim);
};

export const remove = async (req: Request, res: Response) => {
  await deleteSimulation(req.params.id);
  res.json({ status: "deleted" });
};

export const start = async (req: Request, res: Response) => {
  const sim = await getSimulation(req.params.id);
  if (!sim) throw new HttpError(404, "Not found");
  await startSimulation(sim.id, sim.config as any);
  res.json({ status: "started" });
};

export const stop = async (req: Request, res: Response) => {
  stopSimulation(req.params.id);
  res.json({ status: "stopped" });
};

export const pause = async (req: Request, res: Response) => {
  pauseSimulation(req.params.id);
  res.json({ status: "paused" });
};

export const inject = async (req: Request, res: Response) => {
  injectEvent(req.params.id, req.body.event);
  res.json({ status: "injected" });
};

export const failure = async (req: Request, res: Response) => {
  injectFailure(req.params.id, req.body.failureConfig);
  res.json({ status: "failure-injected" });
};

export const traces = async (req: Request, res: Response) => {
  const data = tracesFor(req.params.id);
  res.json(data);
};

export const trace = async (req: Request, res: Response) => {
  const all = tracesFor(req.params.id);
  const one = all.find((t) => t.traceId === req.params.traceId);
  if (!one) throw new HttpError(404, "Not found");
  res.json(one);
};
