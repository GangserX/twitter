'use server';
import { prisma } from './prisma';
import { getServerSession } from 'next-auth';
import { authOptions } from './auth';
import { z } from 'zod';

export async function createPostAction(formData: FormData) {
  const session = await getServerSession(authOptions);
  if (!session?.user?.email) throw new Error('Unauthorized');
  const user = await prisma.user.findUnique({ where: { email: session.user.email } });
  if (!user) throw new Error('Unauthorized');
  const content = formData.get('content');
  const schema = z.string().min(1).max(280);
  const parsed = schema.safeParse(content);
  if (!parsed.success) throw new Error('Invalid content');
  await prisma.post.create({ data: { content: parsed.data, authorId: user.id } });
}

export async function toggleLike(postId: string) {
  const session = await getServerSession(authOptions);
  if (!session?.user?.email) throw new Error('Unauthorized');
  const user = await prisma.user.findUnique({ where: { email: session.user.email } });
  if (!user) throw new Error('Unauthorized');
  const existing = await prisma.like.findUnique({ where: { userId_postId: { userId: user.id, postId } } });
  if (existing) {
    await prisma.like.delete({ where: { userId_postId: { userId: user.id, postId } } });
  } else {
    await prisma.like.create({ data: { userId: user.id, postId } });
  }
}

export async function toggleFollow(userIdToFollow: string) {
  const session = await getServerSession(authOptions);
  if (!session?.user?.email) throw new Error('Unauthorized');
  const me = await prisma.user.findUnique({ where: { email: session.user.email } });
  if (!me) throw new Error('Unauthorized');
  if (me.id === userIdToFollow) return;
  const existing = await prisma.follow.findFirst({ where: { followerId: me.id, followingId: userIdToFollow } });
  if (existing) {
    await prisma.follow.delete({ where: { id: existing.id } });
  } else {
    await prisma.follow.create({ data: { followerId: me.id, followingId: userIdToFollow } });
  }
}

export async function getFeed(limit = 30) {
  const session = await getServerSession(authOptions);
  if (!session?.user?.email) return [];
  const me = await prisma.user.findUnique({ where: { email: session.user.email } });
  if (!me) return [];
  const following = await prisma.follow.findMany({ where: { followerId: me.id }, select: { followingId: true } });
  const authorIds = [me.id, ...following.map(f => f.followingId)];
  return prisma.post.findMany({
    where: { authorId: { in: authorIds } },
    orderBy: { createdAt: 'desc' },
    include: { author: true, likes: true },
    take: limit
  });
}

export async function getUserProfile(username: string) {
  return prisma.user.findUnique({ where: { username }, include: { followers: true, following: true } });
}
