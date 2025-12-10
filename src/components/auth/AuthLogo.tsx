'use client';

import { memo } from 'react';
import { motion } from 'framer-motion';
import { Sparkles } from 'lucide-react';
import Link from 'next/link';

interface AuthLogoProps {
  size?: 'sm' | 'md' | 'lg';
}

const AuthLogo = memo(function AuthLogo({ size = 'md' }: AuthLogoProps) {
  const sizeClasses = {
    sm: 'h-10 w-10',
    md: 'h-14 w-14',
    lg: 'h-16 w-16',
  };

  const iconSizes = {
    sm: 'h-5 w-5',
    md: 'h-7 w-7',
    lg: 'h-8 w-8',
  };

  const textSizes = {
    sm: 'text-xl',
    md: 'text-2xl',
    lg: 'text-3xl',
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: -20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6, ease: 'easeOut' }}
      className="flex flex-col items-center gap-3"
    >
      <Link href="/" className="flex flex-col items-center gap-3">
        <motion.div
          animate={{ 
            y: [-3, 3, -3],
            boxShadow: [
              '0 0 20px rgba(76, 201, 240, 0.3)',
              '0 0 30px rgba(67, 97, 238, 0.4)',
              '0 0 20px rgba(76, 201, 240, 0.3)',
            ]
          }}
          transition={{ duration: 4, repeat: Infinity, ease: 'easeInOut' }}
          className={`${sizeClasses[size]} rounded-2xl bg-gradient-to-r from-[#4cc9f0] to-[#4361ee] flex items-center justify-center`}
        >
          <Sparkles className={`${iconSizes[size]} text-white`} />
        </motion.div>
        <span className={`${textSizes[size]} font-bold gradient-text neon-glow`}>
          Propose AI
        </span>
      </Link>
    </motion.div>
  );
});

export default AuthLogo;
