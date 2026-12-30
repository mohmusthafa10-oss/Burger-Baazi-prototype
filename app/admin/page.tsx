import type { Metadata } from 'next';
import { isAdminAuthenticated } from '@/lib/auth';
import { getAllMenuItems } from '@/lib/db';
import AdminDashboard from '@/components/AdminDashboard';

export const runtime = 'nodejs';
export const dynamic = 'force-dynamic';

export const metadata: Metadata = {
  title: 'Admin | Burger Baazi',
  description: 'Manage Burger Baazi menu items.',
};

export default async function AdminPage() {
  const authenticated = await isAdminAuthenticated();
  const items = authenticated ? getAllMenuItems() : [];

  return <AdminDashboard initialAuthenticated={authenticated} initialItems={items} />;
}
