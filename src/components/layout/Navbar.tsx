import { NavLink } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Sparkles, Library } from 'lucide-react';
import { ROUTES } from '@constants/routes';
import { cn } from '@lib/cn';
import InstallButton from './InstallButton';

const NAV_ITEMS = [
  { to: ROUTES.HOME, label: 'Home', icon: Sparkles },
  { to: ROUTES.LIBRARY, label: 'Library', icon: Library },
];

export default function Navbar() {
  return (
    <header className="fixed top-6 left-1/2 -translate-x-1/2 z-50 w-full px-4 flex justify-center">
      <motion.nav
        initial={{ opacity: 0, y: -16 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
        className="glass-panel flex items-center gap-1 rounded-full px-2 py-2"
        aria-label="Primary"
      >
        <span className="hidden sm:flex items-center gap-2 pl-3 pr-4 font-display font-medium text-sm tracking-tight text-text-primary">
          <span className="h-1.5 w-1.5 rounded-full bg-accent-gradient shadow-glow" />
          CurateAI
        </span>

        <div className="h-5 w-px bg-glass-border hidden sm:block" />

        {NAV_ITEMS.map(({ to, label, icon: Icon }) => (
          <NavLink
            key={to}
            to={to}
            end
            className={({ isActive }) =>
              cn(
                'relative flex items-center gap-1.5 rounded-full px-4 py-2 text-sm font-medium transition-colors duration-300 ease-premium',
                isActive ? 'text-white' : 'text-text-secondary hover:text-text-primary'
              )
            }
          >
            {({ isActive }) => (
              <>
                {isActive && (
                  <motion.span
                    layoutId="nav-pill"
                    className="absolute inset-0 rounded-full bg-accent-gradient shadow-glow -z-10"
                    transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
                  />
                )}
                <Icon size={15} strokeWidth={2.25} />
                <span>{label}</span>
              </>
            )}
          </NavLink>
        ))}

        <InstallButton />
      </motion.nav>
    </header>
  );
}
