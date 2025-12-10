'use client';

import { useState, useCallback, useEffect } from 'react';
import { motion } from 'framer-motion';
import { Mail, ArrowLeft } from 'lucide-react';
import Link from 'next/link';
import { useSearchParams } from 'next/navigation';
import { createClient } from '@/lib/supabase/client';
import {
  AuthCard,
  AuthInput,
  AuthButton,
  AuthAlert,
} from '@/components/auth';
import { useDebounce } from '@/hooks';

export default function ForgotPasswordPage() {
  const searchParams = useSearchParams();
  const [email, setEmail] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');

  const debouncedEmail = useDebounce(email, 300);

  // Check for URL messages
  useEffect(() => {
    const errorMsg = searchParams.get('error');
    const successMsg = searchParams.get('success');
    if (errorMsg) setError(decodeURIComponent(errorMsg));
    if (successMsg) setSuccess(decodeURIComponent(successMsg));
  }, [searchParams]);

  const handleResetPassword = useCallback(async (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);
    setError('');
    setSuccess('');

    try {
      const supabase = createClient();
      const { error } = await supabase.auth.resetPasswordForEmail(debouncedEmail, {
        redirectTo: `${window.location.origin}/auth/callback?redirect_to=/dashboard/reset-password`,
      });

      if (error) {
        setError(error.message);
        setIsLoading(false);
        return;
      }

      setSuccess('Check your email for a password reset link.');
      setIsLoading(false);
    } catch (err) {
      setError('An unexpected error occurred. Please try again.');
      setIsLoading(false);
    }
  }, [debouncedEmail]);

  return (
    <AuthCard
      title="Reset Password"
      subtitle="Enter your email to receive a reset link"
    >
      <form onSubmit={handleResetPassword} className="space-y-5">
        {(error || success) && (
          <AuthAlert
            type={error ? 'error' : 'success'}
            message={error || success}
            onClose={() => {
              setError('');
              setSuccess('');
            }}
          />
        )}

        <AuthInput
          icon={Mail}
          label="Email Address"
          type="email"
          placeholder="you@example.com"
          value={email}
          onChange={setEmail}
          delay={0.3}
          required
        />

        <AuthButton
          type="submit"
          variant="primary"
          isLoading={isLoading}
          delay={0.4}
        >
          Send Reset Link
        </AuthButton>

        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.5 }}
          className="text-center"
        >
          <Link
            href="/sign-in"
            className="inline-flex items-center gap-2 text-sm text-white/50 hover:text-[#4cc9f0] transition-colors"
          >
            <ArrowLeft className="h-4 w-4" />
            Back to Sign In
          </Link>
        </motion.div>
      </form>
    </AuthCard>
  );
}
