import type { ReactNode } from 'react';
import AuroraBackground from '@components/shared/AuroraBackground';
import Navbar from '@components/layout/Navbar';
import ToastViewport from '@components/ui/ToastViewport';
import OfflineBanner from '@components/shared/OfflineBanner';

interface AppLayoutProps {
  children: ReactNode;
}

/** Shared shell for every route: ambient background, floating nav, content well. */
export default function AppLayout({ children }: AppLayoutProps) {
  return (
    <div className="relative min-h-screen w-full">
      <AuroraBackground />
      <Navbar />
      <ToastViewport />
      <OfflineBanner />
      <main className="relative z-10 min-h-screen w-full px-4 pt-32 pb-16 sm:px-8">
        <div className="mx-auto w-full max-w-6xl">{children}</div>
      </main>
    </div>
  );
}
