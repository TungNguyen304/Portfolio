import { PrismaClient } from '@prisma/client';
import { cookies } from 'next/headers';
import { verifyToken } from '@/lib/auth';

const prisma = new PrismaClient();

async function checkAuth() {
  const cookieStore = await cookies();
  const token = cookieStore.get('admin_token')?.value;
  if (!token || !verifyToken(token)) {
    return false;
  }
  return true;
}

export async function GET() {
  try {
    const projects = await prisma.project.findMany({ orderBy: { order: 'asc' } });
    return Response.json(projects);
  } finally {
    await prisma.$disconnect();
  }
}

export async function POST(request: Request) {
  if (!(await checkAuth())) {
    return Response.json({ error: 'Unauthorized' }, { status: 401 });
  }

  try {
    const data = await request.json();
    const project = await prisma.project.create({ data });
    return Response.json(project);
  } catch (error) {
    return Response.json({ error: 'Failed to create project' }, { status: 500 });
  } finally {
    await prisma.$disconnect();
  }
}
