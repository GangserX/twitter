'use client';
import { useState, useTransition } from 'react';
import { toggleLike } from '../lib/actions';

export default function LikeButton({ postId, initialCount }: { postId: string; initialCount: number }) {
  const [count, setCount] = useState(initialCount);
  const [pending, start] = useTransition();
  return (
    <button
      disabled={pending}
      onClick={() => {
        start(async () => {
          setCount(c => (c > initialCount ? initialCount : c + 1));
          await toggleLike(postId);
        });
      }}
      className="text-xs text-neutral-500 hover:text-red-400"
    >❤ {count}</button>
  );
}
