import type { Metadata } from 'next';
import './globals.css';

export const metadata: Metadata = {
  title: 'HireIQ — AI Interview Analyzer',
  description: 'Analyze interview transcripts with AI',
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
