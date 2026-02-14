import { Request, Response } from "express";
import {
  listTemplates,
  getTemplate,
  createTemplate,
  listCategories,
} from "../../services/template.service.js";
import { HttpError } from "../../utils/helpers.js";

export const list = async (_req: Request, res: Response) => {
  res.json(await listTemplates());
};

export const getOne = async (req: Request, res: Response) => {
  const tpl = await getTemplate(req.params.id);
  if (!tpl) throw new HttpError(404, "Not found");
  res.json(tpl);
};

export const create = async (req: Request, res: Response) => {
  const tpl = await createTemplate(req.body);
  res.json(tpl);
};

export const categories = async (_req: Request, res: Response) => {
  res.json(await listCategories());
};
