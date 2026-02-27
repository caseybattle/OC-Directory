import type { Metadata } from 'next';
import { Inter, JetBrains_Mono } from 'next/font/google';
import { ThemeProvider } from '@/components/ThemeProvider';
import './globals.css';

const inter = Inter({
  subsets: ['latin'],
  variable: '--font-sans',
});

const jetbrainsMono = JetBrains_Mono({
  subsets: ['latin'],
  variable: '--font-mono',
});

export const metadata: Metadata = {
  title: {
    default: 'Open Claw & AI Agent Directory | The Ultimate Workflow Hub',
    template: '%s | Open Claw Directory',
  },
  description: 'Discover the best Open Claw tools, AI agent workflows, and automation scripts. Curated directory for developers and AI enthusiasts.',
  keywords: ['Open Claw', 'AI Agents', 'Workflows', 'Automation', 'AI Directory', 'Developer Tools'],
  authors: [{ name: 'Directory Admin' }],
  creator: 'Open Claw Directory',
  openGraph: {
    type: 'website',
    locale: 'en_US',
    url: 'https://openclaw-directory.com',
    title: 'Open Claw & AI Agent Directory',
    description: 'Discover the best Open Claw tools, AI agent workflows, and automation scripts.',
    siteName: 'Open Claw Directory',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Open Claw & AI Agent Directory',
    description: 'Discover the best Open Claw tools, AI agent workflows, and automation scripts.',
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      'max-video-preview': -1,
      'max-image-preview': 'large',
      'max-snippet': -1,
    },
  },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${inter.variable} ${jetbrainsMono.variable}`} suppressHydrationWarning>
      <body className="bg-zinc-50 dark:bg-zinc-950 text-zinc-900 dark:text-zinc-50 font-sans antialiased selection:bg-emerald-500/30 transition-colors duration-300" suppressHydrationWarning>
        <ThemeProvider attribute="class" defaultTheme="system" enableSystem>
          {children}
        </ThemeProvider>
      </body>
    </html>
  );
}
