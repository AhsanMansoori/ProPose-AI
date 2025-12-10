'use client';

import { useState, useCallback, useEffect } from 'react';
import { motion } from 'framer-motion';
import { Mail, Lock, User } from 'lucide-react';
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

export default function SignUpPage() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const [fullName, setFullName] = useState('');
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

  const handleSignUp = useCallback(async (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);
    setError('');

    if (password.length < 6) {
      setError('Password must be at least 6 characters long');
      setIsLoading(false);
      return;
    }

    try {
      const supabase = createClient();
      const { data: { user }, error: signUpError } = await supabase.auth.signUp({
        email: debouncedEmail,
        password,
        options: {
          emailRedirectTo: `${window.location.origin}/auth/callback`,
          data: {
            full_name: fullName,
            email: debouncedEmail,
          },
        },
      });

      if (signUpError) {
        setError(signUpError.message);
        setIsLoading(false);
        return;
      }

      if (user) {
        // Create user profile in public.users table
        try {
          await supabase.from('users').insert({
            id: user.id,
            name: fullName,
            full_name: fullName,
            email: debouncedEmail,
            user_id: user.id,
            token_identifier: user.id,
            created_at: new Date().toISOString(),
          });
        } catch (profileError) {
          console.error('Error creating user profile:', profileError);
        }
      }

      setSuccess('Thanks for signing up! Please check your email for a verification link.');
      setIsLoading(false);
    } catch (err) {
      setError('An unexpected error occurred. Please try again.');
      setIsLoading(false);
    }
  }, [debouncedEmail, password, fullName]);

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
      title="Sign Up"
      subtitle="Create your Propose AI account"
    >
      <form onSubmit={handleSignUp} className="space-y-5">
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
          icon={User}
          label="Full Name"
          type="text"
          placeholder="John Doe"
          value={fullName}
          onChange={setFullName}
          delay={0.3}
          required
        />

        <AuthInput
          icon={Mail}
          label="Email Address"
          type="email"
          placeholder="you@example.com"
          value={email}
          onChange={setEmail}
          delay={0.4}
          required
        />

        <AuthInput
          icon={Lock}
          label="Password"
          type="password"
          placeholder="Create a strong password"
          value={password}
          onChange={setPassword}
          delay={0.5}
          required
          minLength={6}
        />

        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.55 }}
          className="text-xs text-white/40"
        >
          Password must be at least 6 characters long
        </motion.p>

        <AuthButton
          type="submit"
          variant="primary"
          isLoading={isLoading}
          delay={0.6}
        >
          Create Account
        </AuthButton>

        <AuthDivider delay={0.7} />

        <SocialButtons
          delay={0.8}
          onGoogleClick={() => handleSocialLogin('google')}
          onGithubClick={() => handleSocialLogin('github')}
        />

        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.9 }}
          className="text-center text-sm text-white/50"
        >
          Already have an account?{' '}
          <Link
            href="/sign-in"
            className="text-[#4cc9f0] hover:text-[#4361ee] font-medium transition-colors"
          >
            Sign in
          </Link>
        </motion.p>

        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1 }}
          className="text-center text-xs text-white/30"
        >
          By signing up, you agree to our{' '}
          <Link href="/terms" className="text-white/50 hover:text-white/70 underline">
            Terms of Service
          </Link>{' '}
          and{' '}
          <Link href="/privacy" className="text-white/50 hover:text-white/70 underline">
            Privacy Policy
          </Link>
        </motion.p>
      </form>
    </AuthCard>
  );
}
