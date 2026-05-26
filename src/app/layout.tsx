import * as React from 'react';
import type { Metadata } from 'next';
import { Inter } from 'next/font/google';
import NextLink from 'next/link';

import '@/styles/globals.css';
import '@/styles/magazine.css';

const inter = Inter({
  subsets: ['latin'],
  variable: '--font-body',
  display: 'swap',
});

export const metadata: Metadata = {
  title: {
    template: '%s · Magazine',
    default: 'Magazine',
  },
  description: 'A quiet digital magazine, drawn from markdown files.',
};

export default function RootLayout({ children }: React.PropsWithChildren) {
  return (
    <html lang="en" suppressHydrationWarning className={inter.variable}>
      <body suppressHydrationWarning>
        <div className="MagazineSurface">
          <header className="MagazineSurface__nav">
            <NextLink href="/" className="MagazineSurface__brand">
              Magazine
            </NextLink>
            <nav aria-label="magazine">
              <NextLink href="/" className="MagazineSurface__navlink">
                All Issues
              </NextLink>
            </nav>
          </header>
          <main id="main" className="MagazineSurface__main">
            {children}
          </main>
          <footer className="MagazineSurface__foot">
            <span>© Magazine Starter</span>
            <a
              href="https://github.com/alfviktor/magazine-starter"
              className="MagazineSurface__navlink"
            >
              Source
            </a>
          </footer>
        </div>
      </body>
    </html>
  );
}
