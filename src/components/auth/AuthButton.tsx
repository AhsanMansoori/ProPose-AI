'use client';

import { memo, ReactNode } from 'react';
import { motion } from 'framer-motion';
import { Loader2 } from 'lucide-react';
import { cn } from '@/lib/utils';

interface AuthButtonProps {
  children: ReactNode;
  type?: 'submit' | 'button';
  variant?: 'primary' | 'social';
  isLoading?: boolean;
  disabled?: boolean;
  onClick?: () => void;
  delay?: number;
  className?: string;
  icon?: ReactNode;
}

const AuthButton = memo(function AuthButton({
  children,
  type = 'button',
  variant = 'primary',
  isLoading = false,
  disabled = false,
  onClick,
  delay = 0,
  className,
  icon,
}: AuthButtonProps) {
  const isPrimary = variant === 'primary';

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, delay }}
    >
      <motion.button
        type={type}
        onClick={onClick}
        disabled={disabled || isLoading}
        whileHover={{ scale: 1.02, boxShadow: isPrimary ? '0 0 30px rgba(76, 201, 240, 0.4)' : undefined }}
        whileTap={{ scale: 0.98 }}
        className={cn(
          'w-full py-3.5 px-6 rounded-xl font-semibold',
          'flex items-center justify-center gap-2',
          'transition-all duration-300',
          'disabled:opacity-50 disabled:cursor-not-allowed',
          isPrimary
            ? 'bg-gradient-to-r from-[#4cc9f0] to-[#4361ee] text-white'
            : 'bg-white/5 border border-white/10 text-white hover:bg-white/10',
          className
        )}
      >
        {isLoading ? (
          <>
            <Loader2 className="h-5 w-5 animate-spin" />
            <span>Please wait...</span>
          </>
        ) : (
          <>
            {icon}
            {children}
          </>
        )}
      </motion.button>
    </motion.div>
  );
});

export default AuthButton;
