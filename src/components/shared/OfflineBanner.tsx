import { AnimatePresence, motion } from 'framer-motion';
import { WifiOff } from 'lucide-react';
import { useOnlineStatus } from '@hooks/useOnlineStatus';

export default function OfflineBanner() {
  const isOnline = useOnlineStatus();

  return (
    <AnimatePresence>
      {!isOnline && (
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: 24 }}
          transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
          role="status"
          className="fixed bottom-6 left-1/2 z-[150] flex -translate-x-1/2 items-center gap-2 rounded-full border border-danger/30 bg-danger/15 px-4 py-2 text-xs font-medium text-danger backdrop-blur-glass"
        >
          <WifiOff size={14} />
          You&rsquo;re offline — changes will fail until you&rsquo;re back online.
        </motion.div>
      )}
    </AnimatePresence>
  );
}
