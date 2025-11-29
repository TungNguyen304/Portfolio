import { PrismaClient } from '@prisma/client';
import { verifyPassword, createToken } from '@/lib/auth';
import { cookies } from 'next/headers';

const prisma = new PrismaClient();

export async function POST(request: Request) {
  try {
    const { email, password } = await request.json();

    const user = await prisma.user.findUnique({ where: { email } });

    if (!user || !(await verifyPassword(password, user.password))) {
      return Response.json({ error: 'Invalid credentials' }, { status: 401 });
    }

    const token = createToken(user.id);
    const cookieStore = await cookies();
    cookieStore.set('admin_token', token, {
      httpOnly: true,
      secure: process.env.NODE_ENV === 'production',
      sameSite: 'lax',
      maxAge: 30 * 24 * 60 * 60, // 30 days
    });

    return Response.json({ success: true, token });
  } catch (error) {
    return Response.json({ error: 'Authentication failed' }, { status: 500 });
  } finally {
    await prisma.$disconnect();
  }
}
