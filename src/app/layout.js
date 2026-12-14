// src/app/layout.js
import './globals.css';
import ClientShell from '../components/ClientShell';

export const metadata = {
  title: 'Kalapkaar Productions',
  description: 'Kalapkaar Productions - Music, Video and Film Production House',
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>
        <ClientShell>{children}</ClientShell>
      </body>
    </html>
  );
}
