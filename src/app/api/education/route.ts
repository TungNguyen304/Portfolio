import { PrismaClient } from "@prisma/client";

const prisma = new PrismaClient();

export async function GET() {
  try {
    const educations = await prisma.education.findMany({ orderBy: { order: "asc" } });
    return Response.json(educations);
  } finally {
    await prisma.$disconnect();
  }
}
