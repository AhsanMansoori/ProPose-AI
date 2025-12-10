'use client';

import { memo, ReactNode } from 'react';
import { motion } from 'framer-motion';
import AuthLogo from './AuthLogo';

interface AuthCardProps {
  children: ReactNode;
  title: string;
  subtitle: string;
}

const BackgroundOrb = memo(function BackgroundOrb({ 
  className, 
  delay = 0 
}: { 
  className: string; 
  delay?: number;
}) {
  return (
    <motion.div
      animate={{
        scale: [1, 1.2, 1],
        opacity: [0.3, 0.5, 0.3],
      }}
      transition={{ duration: 8, repeat: Infinity, ease: 'easeInOut', delay }}
      className={className}
    />
  );
});

const AuthCard = memo(function AuthCard({ children, title, subtitle }: AuthCardProps) {
  return (
    <div className="relative min-h-screen flex items-center justify-center overflow-hidden px-4 py-8">
      {/* Background gradient */}
      <div className="absolute inset-0 bg-gradient-to-br from-[#0f172a] via-[#1e1b4b] to-[#0f172a]" />
      
      {/* Animated background orbs */}
      <BackgroundOrb className="absolute top-1/4 left-1/4 w-96 h-96 bg-[#4cc9f0]/20 rounded-full blur-3xl" />
      <BackgroundOrb className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-[#4361ee]/20 rounded-full blur-3xl" delay={2} />
      <BackgroundOrb className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-[#4361ee]/10 rounded-full blur-3xl" delay={4} />

      {/* Card container */}
      <motion.div
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.6, ease: 'easeOut' }}
        className="relative z-10 w-full max-w-md"
      >
        {/* Floating animation wrapper */}
        <motion.div
          animate={{ y: [-5, 5, -5] }}
          transition={{ duration: 6, repeat: Infinity, ease: 'easeInOut' }}
        >
          {/* Glass card */}
          <div className="glass rounded-3xl p-8 md:p-10 shadow-2xl">
            {/* Logo */}
            <div className="mb-8">
              <AuthLogo size="md" />
            </div>

            {/* Title and subtitle */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.2 }}
              className="text-center mb-8"
            >
              <h1 className="text-3xl md:text-4xl font-bold text-white mb-2">{title}</h1>
              <p className="text-white/60">{subtitle}</p>
            </motion.div>

            {/* Form content */}
            {children}
          </div>
        </motion.div>
      </motion.div>
    </div>
  );
});

export default AuthCard;
