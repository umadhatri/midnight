import type { Metadata } from 'next';
import './globals.css';
import { AuthProvider } from '@/context/AuthContext';
import { Navbar } from '@/components/layout/Navbar';
import { Footer } from '@/components/layout/Footer';
import { LoginModal } from '@/components/auth/LoginModal';

export const metadata: Metadata = {
  title: 'Privacy-Verified Compliance (PVC) | Midnight ZK Platform',
  description: 'Anonymous Financial Accountability and Regulatory Verification powered by zero-knowledge proofs on the Midnight Network.',
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="dark">
      <body className="bg-slate-950 text-slate-100 min-h-screen flex flex-col font-sans antialiased">
        <AuthProvider>
          <Navbar />
          <main className="flex-1">{children}</main>
          <Footer />
          <LoginModal />
        </AuthProvider>
      </body>
    </html>
  );
}
