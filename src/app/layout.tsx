import './globals.css';
import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Shorts Uploader Agent',
  description: 'Automate YouTube Shorts uploads with AI',
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body className="min-h-screen bg-neutral-950 text-neutral-100">
        <main className="container mx-auto p-6">{children}</main>
      </body>
    </html>
  );
}
