import type { Metadata } from 'next';
import { Bangers, Barlow_Condensed, DM_Sans, Space_Grotesk } from 'next/font/google';
import './globals.css';
import SiteShell from '@/components/SiteShell';
const dmSans = DM_Sans({ subsets: ['latin'], weight: ['400', '500', '600', '700', '800', '900'], variable: '--font-dm-sans', display: 'swap' });
const spaceGrotesk = Space_Grotesk({ subsets: ['latin'], weight: ['400', '500', '600', '700'], variable: '--font-space-grotesk', display: 'swap' });
const barlowCondensed = Barlow_Condensed({ subsets: ['latin'], weight: ['700', '800', '900'], variable: '--font-barlow-condensed', display: 'swap' });
const bangers = Bangers({ subsets: ['latin'], weight: '400', variable: '--font-bangers', display: 'swap' });
export const metadata: Metadata = { title: 'Burger Baazi | Full Tummy. Happy You.', description: 'Big flavour, bigger cravings. Meet your next favourite burger at Burger Baazi.' };
export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <html lang="en"><body className={`${dmSans.variable} ${spaceGrotesk.variable} ${barlowCondensed.variable} ${bangers.variable}`}><SiteShell>{children}</SiteShell></body></html>;
}
