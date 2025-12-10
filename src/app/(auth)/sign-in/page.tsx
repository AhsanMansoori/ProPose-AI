'use client';

import { useState, useCallback, useEffect } from 'react';
import { motion } from 'framer-motion';
import { Mail, Lock } from 'lucide-react';
import Link from 'next/link';
import { useRouter, useSearchParams } from 'next/navigation';
import { createClient } from '@/lib/supabase/client';
import {
  AuthCard,
  AuthInput,
  AuthButton,
  AuthDivider,
  AuthAlert,
  SocialButtons,
} from '@/components/auth';
import { useDebounce } from '@/hooks';

export default function SignInPage() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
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

  const handleSignIn = useCallback(async (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);
    setError('');

    try {
      const supabase = createClient();
      const { error } = await supabase.auth.signInWithPassword({
        email: debouncedEmail,
        password,
      });

      if (error) {
        setError(error.message);
        setIsLoading(false);
        return;
      }

      router.push('/dashboard');
    } catch (err) {
      setError('An unexpected error occurred. Please try again.');
      setIsLoading(false);
    }
  }, [debouncedEmail, password, router]);

  const handleSocialLogin = useCallback(async (provider: 'google' | 'github') => {
    try {
      const supabase = createClient();
      const { error } = await supabase.auth.signInWithOAuth({
        provider,
        options: {
          redirectTo: `${window.location.origin}/auth/callback`,
        },
      });

      if (error) {
        setError(error.message);
      }
    } catch (err) {
      setError('An unexpected error occurred. Please try again.');
    }
  }, []);

  return (
    <AuthCard
      title="Sign In"
      subtitle="Welcome back to Propose AI"
    >
      <form onSubmit={handleSignIn} className="space-y-5">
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

        <div className="space-y-2">
          <AuthInput
            icon={Lock}
            label="Password"
            type="password"
            placeholder="Enter your password"
            value={password}
            onChange={setPassword}
            delay={0.4}
            required
          />
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.5 }}
            className="flex justify-end"
          >
            <Link
              href="/forgot-password"
              className="text-sm text-white/50 hover:text-[#4cc9f0] transition-colors"
            >
              Forgot password?
            </Link>
          </motion.div>
        </div>

        <AuthButton
          type="submit"
          variant="primary"
          isLoading={isLoading}
          delay={0.5}
        >
          Sign In
        </AuthButton>

        <AuthDivider delay={0.6} />

        <SocialButtons
          delay={0.7}
          onGoogleClick={() => handleSocialLogin('google')}
          onGithubClick={() => handleSocialLogin('github')}
        />

        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.8 }}
          className="text-center text-sm text-white/50"
        >
          Don&apos;t have an account?{' '}
          <Link
            href="/sign-up"
            className="text-[#4cc9f0] hover:text-[#4361ee] font-medium transition-colors"
          >
            Sign up
          </Link>
        </motion.p>
      </form>
    </AuthCard>
  );
}
