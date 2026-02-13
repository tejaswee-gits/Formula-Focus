import type { Metadata } from 'next';
import './globals.css';

export const metadata: Metadata = {
  title: 'Formula Focus - F1 Hub',
  description: 'The ultimate hub for Formula 1 news, schedules, and performance updates.',
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
      </head>
      <body>
        <main>{children}</main>
      </body>
    </html>
  );
}
