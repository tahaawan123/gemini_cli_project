// app/layout.tsx
import type { Metadata } from "next";
import { Jost, Dancing_Script } from 'next/font/google';
import "./globals.css";

const jost = Jost({
  subsets: ['latin'],
  weight: ['400', '500', '600', '700'],
  variable: '--font-jost',
});

const dancingScript = Dancing_Script({
  subsets: ['latin'],
  weight: '700',
  variable: '--font-dancing-script',
});

export const metadata: Metadata = {
  title: "Canva Clone",
  description: "A new era of imagination",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className={`${jost.variable} ${dancingScript.variable}`}>
        {children}
      </body>
    </html>
  );
}
