'use client';
import { useState, useTransition } from 'react';
import { createPostAction } from '../lib/actions';

export default function PostComposer() {
  const [content, setContent] = useState('');
  const [pending, startTransition] = useTransition();
  return (
    <form action={(formData) => {
      startTransition(async () => {
        await createPostAction(formData);
        setContent('');
      });
    }} className="border border-neutral-800 rounded p-3 space-y-2">
      <textarea name="content" value={content} onChange={e=>setContent(e.target.value)} maxLength={280} placeholder="What's happening?" className="w-full bg-neutral-900 rounded p-2 h-24 resize-none outline-none" />
      <div className="flex justify-between text-xs text-neutral-500">
        <span>{content.length}/280</span>
        <button disabled={!content.trim() || pending} className="bg-blue-600 hover:bg-blue-500 disabled:opacity-50 px-3 py-1 rounded text-sm">Post</button>
      </div>
    </form>
  );
}
