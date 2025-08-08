'use client';
import { useState } from 'react';
import LikeButton from './LikeButton';

type Post = {
  id: string;
  content: string;
  createdAt: string;
  author: { id: string; name: string; username: string | null };
  likes: { userId: string }[];
};

export default function PostList({ initialPosts }: { initialPosts: Post[] }) {
  const [posts] = useState(initialPosts);
  return (
    <ul className="space-y-3">
      {posts.map(p => (
        <li key={p.id} className="border border-neutral-800 rounded p-3">
          <div className="flex justify-between items-center mb-1">
            <span className="text-sm text-neutral-400">{p.author.name}</span>
            <span className="text-xs text-neutral-600">{new Date(p.createdAt).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}</span>
          </div>
            <p className="whitespace-pre-wrap text-sm leading-snug">{p.content}</p>
          <div className="mt-2">
            <LikeButton postId={p.id} initialCount={p.likes.length} />
          </div>
        </li>
      ))}
    </ul>
  );
}
