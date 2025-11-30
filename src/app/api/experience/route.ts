import { PrismaClient } from "@prisma/client";

const prisma = new PrismaClient();

export async function GET() {
  try {
    const experiences = await prisma.experience.findMany({ orderBy: { order: "asc" } });
    return Response.json(experiences);
  } finally {
    await prisma.$disconnect();
  }
}
