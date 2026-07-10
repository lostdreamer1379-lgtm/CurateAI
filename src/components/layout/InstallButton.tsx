import { AnimatePresence, motion } from 'framer-motion';
import { Download } from 'lucide-react';
import { useInstallPrompt } from '@hooks/useInstallPrompt';

export default function InstallButton() {
  const { canInstall, promptInstall } = useInstallPrompt();

  return (
    <AnimatePresence>
      {canInstall && (
        <motion.button
          type="button"
          onClick={promptInstall}
          initial={{ opacity: 0, scale: 0.8, width: 0 }}
          animate={{ opacity: 1, scale: 1, width: 'auto' }}
          exit={{ opacity: 0, scale: 0.8, width: 0 }}
          transition={{ duration: 0.25, ease: [0.16, 1, 0.3, 1] }}
          aria-label="Install CurateAI"
          className="flex items-center gap-1.5 overflow-hidden whitespace-nowrap rounded-full px-3.5 py-2 text-xs font-medium text-text-secondary transition-colors duration-200 hover:bg-glass-hover hover:text-text-primary"
        >
          <Download size={13} />
          Install
        </motion.button>
      )}
    </AnimatePresence>
  );
}
