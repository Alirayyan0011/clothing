import { getServerSession } from 'next-auth';
import { authOptions } from './nextauth';
import { redirect } from 'next/navigation';

export async function getSession() {
  return await getServerSession(authOptions);
}

export async function getCurrentUser() {
  const session = await getSession();
  return session?.user;
}

export async function requireAuth(redirectTo: string = '/auth/login') {
  const session = await getSession();
  if (!session) {
    redirect(redirectTo);
  }
  return session;
}

export async function requireAdmin(redirectTo: string = '/auth/login') {
  const session = await getSession();
  if (!session || session.user.role !== 'admin') {
    redirect(redirectTo);
  }
  return session;
}

export function isAdmin(session: any): boolean {
  return session?.user?.role === 'admin';
}

export function isAuthenticated(session: any): boolean {
  return !!session?.user;
}