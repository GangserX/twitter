import Link from 'next/link';
import { getServerSession } from 'next-auth';
import { authOptions } from '../lib/auth';
import SignOutButton from './SignOutButton';

export default async function NavBar() {
  const session = await getServerSession(authOptions);
  return (
    <header className="border-b border-neutral-800 mb-4">
      <nav className="max-w-xl mx-auto flex items-center justify-between px-4 py-3">
        <Link href="/" className="font-bold tracking-tight">MiniTwitter</Link>
        <div className="flex gap-3 items-center text-sm">
          {session ? (
            <>
              <span className="text-neutral-400">{session.user?.name}</span>
              <SignOutButton />
            </>
          ) : (
            <>
              <Link href="/auth/signin" className="text-blue-400">Sign In</Link>
              <Link href="/auth/signup" className="text-blue-400">Sign Up</Link>
            </>
          )}
        </div>
      </nav>
    </header>
  );
}
