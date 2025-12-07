import type { Metadata } from 'next';
import './globals.css';

export const metadata: Metadata = {
  title: 'test-1',
  description: 'Test 1',
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
