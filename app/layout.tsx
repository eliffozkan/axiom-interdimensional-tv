import type { Metadata } from 'next';
import './globals.css';
import './compact.css';
import './theme.css';
export const metadata: Metadata = { title: 'AXIOM — Interdimensional Broadcast System', description: 'Change the rules. See the world. Understand why.' };
export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) { return <html lang="en"><body>{children}</body></html>; }
