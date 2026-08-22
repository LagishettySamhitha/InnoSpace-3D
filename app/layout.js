import './globals.css';
import { Cormorant_Garamond, Plus_Jakarta_Sans } from 'next/font/google';

const cormorant = Cormorant_Garamond({
  subsets: ['latin'],
  weight: ['400', '600'],
  variable: '--font-cormorant',
  display: 'swap',
});

const jakarta = Plus_Jakarta_Sans({
  subsets: ['latin'],
  weight: ['400', '500', '600'],
  variable: '--font-jakarta',
  display: 'swap',
});

export const metadata = {
  title: 'InnoSpace 3D | Architectural Walkthrough',
  description: 'An immersive, scroll-scrubbed cinematic tour of the InnoSpace executive suite and architectural lounge.',
  generator: 'GWD Global, rp-3d-immersive',
  authors: [{ name: 'GWD Global' }],
  creator: 'GWD Global',
};

export default function RootLayout({ children }) {
  return (
    <html lang="en" className={`${cormorant.variable} ${jakarta.variable}`}>
      <body>{children}</body>
    </html>
  );
}
