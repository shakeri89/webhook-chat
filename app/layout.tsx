import type { Metadata } from 'next';
import './globals.css';

export const metadata: Metadata = {
  title: 'Chat via Webhook',
  description: 'Simple chat UI that sends messages to a webhook and displays responses.'
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}


