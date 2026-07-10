import { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { getGreeting } from '@utils/greeting';

export default function Greeting() {
  const [greeting, setGreeting] = useState(getGreeting);

  useEffect(() => {
    const interval = window.setInterval(() => setGreeting(getGreeting()), 60_000);
    return () => window.clearInterval(interval);
  }, []);

  return (
    <div className="text-center">
      <motion.h1
        initial={{ opacity: 0, y: 16 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
        className="font-display text-4xl font-medium tracking-tight text-text-primary sm:text-5xl md:text-6xl"
      >
        {greeting}
      </motion.h1>
      <motion.p
        initial={{ opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, delay: 0.12, ease: [0.16, 1, 0.3, 1] }}
        className="mx-auto mt-4 max-w-md text-balance text-lg text-text-secondary sm:text-xl"
      >
        Found a new AI?
        <br />
        <span className="text-gradient font-medium">Let&rsquo;s save it.</span>
      </motion.p>
    </div>
  );
}
