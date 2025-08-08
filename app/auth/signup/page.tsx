'use client';
import { useState } from 'react';
import { z } from 'zod';

export default function SignUpPage() {
  const [form, setForm] = useState({ name: '', username: '', email: '', password: '' });
  const [error, setError] = useState('');
  const onChange = (e: React.ChangeEvent<HTMLInputElement>) => setForm(f => ({ ...f, [e.target.name]: e.target.value }));
  const onSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    const schema = z.object({ name: z.string().min(1), username: z.string().min(3), email: z.string().email(), password: z.string().min(6) });
    const parsed = schema.safeParse(form);
    if (!parsed.success) { setError('Invalid input'); return; }
    const res = await fetch('/api/signup', { method: 'POST', body: JSON.stringify(form) });
    if (!res.ok) setError('Could not create account');
    else window.location.href = '/auth/signin';
  };
  return (
    <div className="space-y-4">
      <h1 className="text-2xl font-semibold">Sign Up</h1>
      <form onSubmit={onSubmit} className="space-y-3">
        {['name','username','email','password'].map(field => (
          <input key={field} name={field} type={field==='password'?'password':'text'} value={(form as any)[field]} onChange={onChange} placeholder={field} className="w-full rounded bg-neutral-800 px-3 py-2 capitalize" />
        ))}
        {error && <p className="text-red-400 text-sm">{error}</p>}
        <button className="bg-blue-600 hover:bg-blue-500 transition px-4 py-2 rounded" type="submit">Create Account</button>
      </form>
    </div>
  );
}
