'use client';
import { SessionProvider as SessionProviderImpl } from 'next-auth/react';
import { ReactNode } from 'react';

export function SessionProvider({ children }: { children: ReactNode }) {
  return <SessionProviderImpl>{children}</SessionProviderImpl>;
}
