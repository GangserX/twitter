import { NextResponse } from 'next/server';
import { prisma } from '../../../lib/prisma';
import { z } from 'zod';
import bcrypt from 'bcrypt';

export async function POST(req: Request) {
  try {
    const body = await req.json();
    const schema = z.object({ name: z.string(), username: z.string().min(3), email: z.string().email(), password: z.string().min(6) });
    const parsed = schema.safeParse(body);
    if (!parsed.success) return NextResponse.json({ error: 'Invalid' }, { status: 400 });
    const { name, username, email, password } = parsed.data;
    const hash = await bcrypt.hash(password, 10);
    await prisma.user.create({ data: { name, username, email, password: hash } });
    return NextResponse.json({ ok: true });
  } catch (e: any) {
    return NextResponse.json({ error: 'Error' }, { status: 500 });
  }
}
