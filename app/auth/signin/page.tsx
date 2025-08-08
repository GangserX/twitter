'use client';
import { signIn } from 'next-auth/react';
import { useState } from 'react';
import Link from 'next/link';

export default function SignInPage() {
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const onSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    const res = await signIn('credentials', { username, password, redirect: false });
    if (res?.error) setError('Invalid credentials');
    else window.location.href = '/';
  };
  return (
    <div className="space-y-4">
      <h1 className="text-2xl font-semibold">Sign In</h1>
      <form onSubmit={onSubmit} className="space-y-3">
        <input className="w-full rounded bg-neutral-800 px-3 py-2" placeholder="Username" value={username} onChange={e=>setUsername(e.target.value)} />
        <input type="password" className="w-full rounded bg-neutral-800 px-3 py-2" placeholder="Password" value={password} onChange={e=>setPassword(e.target.value)} />
        {error && <p className="text-red-400 text-sm">{error}</p>}
        <button className="bg-blue-600 hover:bg-blue-500 transition px-4 py-2 rounded" type="submit">Sign In</button>
      </form>
      <p className="text-sm text-neutral-400">Need an account? <Link href="/auth/signup" className="text-blue-400">Sign up</Link></p>
    </div>
  );
}
