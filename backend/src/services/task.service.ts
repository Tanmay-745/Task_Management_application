import { prisma } from "../config/db";

export const createTask = async (data: any, userId: string) => {
  return prisma.task.create({
    data: {
      ...data,
      creatorId: userId,
    },
  });
};
