import type { Metadata } from 'next';
import './globals.css';
import SiteShell from '@/components/SiteShell';
export const metadata: Metadata = { title: 'Burger Baazi | Full Tummy. Happy You.', description: 'Big flavour, bigger cravings. Meet your next favourite burger at Burger Baazi.' };
export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <html lang="en"><body><SiteShell>{children}</SiteShell></body></html>;
}
