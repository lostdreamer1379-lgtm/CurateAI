import { useMemo } from 'react';
import { motion } from 'framer-motion';

interface Particle {
  id: number;
  size: number;
  left: string;
  top: string;
  duration: number;
  delay: number;
  opacity: number;
}

function generateParticles(count: number): Particle[] {
  return Array.from({ length: count }, (_, id) => ({
    id,
    size: 1 + Math.random() * 2.5,
    left: `${Math.random() * 100}%`,
    top: `${Math.random() * 100}%`,
    duration: 8 + Math.random() * 10,
    delay: Math.random() * 6,
    opacity: 0.2 + Math.random() * 0.4,
  }));
}

/**
 * Full-viewport, fixed backdrop: pure black base, a slow-drifting aurora glow,
 * and sparse floating particles. Purely decorative — aria-hidden, pointer-events none.
 */
export default function AuroraBackground() {
  const particles = useMemo(() => generateParticles(28), []);

  return (
    <div aria-hidden className="fixed inset-0 -z-10 overflow-hidden bg-bg pointer-events-none">
      <div className="absolute inset-0 aurora-bg" />

      {particles.map((p) => (
        <motion.span
          key={p.id}
          className="absolute rounded-full bg-white"
          style={{
            width: p.size,
            height: p.size,
            left: p.left,
            top: p.top,
            opacity: p.opacity,
          }}
          animate={{
            y: [0, -18, 0],
            opacity: [p.opacity, p.opacity * 0.3, p.opacity],
          }}
          transition={{
            duration: p.duration,
            delay: p.delay,
            repeat: Infinity,
            ease: 'easeInOut',
          }}
        />
      ))}

      {/* Soft vignette so content near the viewport edges stays legible */}
      <div className="absolute inset-0 bg-[radial-gradient(120%_100%_at_50%_0%,transparent_0%,rgba(0,0,0,0.4)_100%)]" />
    </div>
  );
}
