import { prisma } from "../config/database.js";

export const listTemplates = () => prisma.template.findMany();
export const getTemplate = (id: string) =>
  prisma.template.findUnique({ where: { id } });
export const createTemplate = (data: any) => prisma.template.create({ data });
export const listCategories = async () => {
  const templates = await prisma.template.findMany({
    select: { category: true },
    distinct: ["category"],
  });
  return templates.map((t: { category: string }) => t.category);
};
