'use client';

import { memo } from 'react';
import { motion } from 'framer-motion';

interface AuthDividerProps {
  text?: string;
  delay?: number;
}

const AuthDivider = memo(function AuthDivider({ text = 'or continue with', delay = 0 }: AuthDividerProps) {
  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.5, delay }}
      className="relative my-6"
    >
      <div className="absolute inset-0 flex items-center">
        <div className="w-full border-t border-white/10" />
      </div>
      <div className="relative flex justify-center text-sm">
        <span className="px-4 bg-transparent text-white/40">{text}</span>
      </div>
    </motion.div>
  );
});

export default AuthDivider;
