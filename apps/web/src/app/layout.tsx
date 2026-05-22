import type { Metadata } from 'next';
import './styles.css';

export const metadata: Metadata = {
  title: 'Xaday',
  description: 'Compras coletivas por bairro para familias em Angola',
  manifest: '/manifest.json'
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="pt-AO">
      <body>{children}</body>
    </html>
  );
}
