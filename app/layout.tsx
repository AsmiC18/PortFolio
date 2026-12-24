import type { Metadata } from 'next';
import './globals.css';

export const metadata: Metadata = {
  title: 'Asmi Chaudhary | Technology, curiosity and building',
  description: 'A portfolio by Asmi Chaudhary, an Information Technology student interested in technology, learning and building useful things.',
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <html lang="en"><body>{children}</body></html>;
}
