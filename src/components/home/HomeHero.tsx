'use client';

import { memo, useMemo } from 'react';
import { motion } from 'framer-motion';
import { Play, ArrowRight } from 'lucide-react';
import { Button } from '@/components/ui/button';
import Link from 'next/link';
import Image from 'next/image';
import { usePrefersReducedMotion } from '@/hooks';

const BackgroundOrb = memo(function BackgroundOrb({ 
  className, 
  delay = 0 
}: { 
  className: string; 
  delay?: number;
}) {
  const prefersReducedMotion = usePrefersReducedMotion();
  
  if (prefersReducedMotion) {
    return <div className={className} />;
  }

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

const FloatingCard = memo(function FloatingCard({ 
  children, 
  className,
  delay = 0 
}: { 
  children: React.ReactNode; 
  className: string;
  delay?: number;
}) {
  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.8 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ delay, duration: 0.5 }}
      className={className}
    >
      {children}
    </motion.div>
  );
});

function HomeHero() {
  const prefersReducedMotion = usePrefersReducedMotion();

  const animationProps = useMemo(() => ({
    initial: prefersReducedMotion ? {} : { opacity: 0, y: 30 },
    animate: { opacity: 1, y: 0 },
    transition: { duration: 0.6 },
  }), [prefersReducedMotion]);

  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden pt-24 pb-16 px-4">
      <div className="absolute inset-0 bg-gradient-to-br from-[#0f172a] via-[#1e1b4b] to-[#0f172a]" />
      
      <BackgroundOrb className="absolute top-1/4 left-1/4 w-96 h-96 bg-[#4cc9f0]/20 rounded-full blur-3xl" />
      <BackgroundOrb className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-[#4361ee]/20 rounded-full blur-3xl" delay={2} />

      <div className="relative z-10 max-w-7xl mx-auto">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          <motion.div
            initial={prefersReducedMotion ? {} : { opacity: 0, x: -50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, ease: 'easeOut' }}
            className="text-center lg:text-left"
          >
            <motion.div {...animationProps} transition={{ delay: 0.2, duration: 0.6 }} className="inline-block mb-6">
              <span className="glass px-4 py-2 rounded-full text-sm text-white/80">
                ✨ AI-Powered Freelancing Platform
              </span>
            </motion.div>

            <motion.h1
              {...animationProps}
              transition={{ delay: 0.3, duration: 0.6 }}
              className="text-4xl md:text-5xl lg:text-6xl font-bold text-white mb-6 leading-tight"
            >
              AI-Powered Freelancing Assistant for{' '}
              <span className="gradient-text neon-glow">
                Profile Boosting, Proposals & Analytics
              </span>
            </motion.h1>

            <motion.p
              {...animationProps}
              transition={{ delay: 0.4, duration: 0.6 }}
              className="text-lg md:text-xl text-white/70 mb-8 max-w-xl mx-auto lg:mx-0"
            >
              Optimize your freelance journey with personalized insights, job alerts, and smart proposals.
            </motion.p>

            <motion.div
              {...animationProps}
              transition={{ delay: 0.5, duration: 0.6 }}
              className="flex flex-col sm:flex-row gap-4 justify-center lg:justify-start"
            >
              <Link href="/sign-up">
                <motion.div
                  whileHover={{ scale: 1.05, boxShadow: '0 0 30px rgba(76, 201, 240, 0.5)' }}
                  whileTap={{ scale: 0.95 }}
                >
                  <Button
                    size="lg"
                    className="bg-gradient-to-r from-[#4cc9f0] to-[#4361ee] text-white border-0 px-8 py-6 text-lg gap-2"
                  >
                    Start Free Trial
                    <ArrowRight className="h-5 w-5" />
                  </Button>
                </motion.div>
              </Link>
              <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}>
                <Button
                  size="lg"
                  variant="outline"
                  className="glass text-white border-white/20 px-8 py-6 text-lg gap-2 hover:bg-white/10"
                >
                  <Play className="h-5 w-5" />
                  Watch Demo
                </Button>
              </motion.div>
            </motion.div>
          </motion.div>

          <motion.div
            initial={prefersReducedMotion ? {} : { opacity: 0, x: 50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, ease: 'easeOut', delay: 0.3 }}
            className="relative"
          >
            <motion.div
              animate={prefersReducedMotion ? {} : { y: [0, -10, 0] }}
              transition={{ duration: 4, repeat: Infinity, ease: 'easeInOut' }}
              className="relative"
            >
              <div className="glass rounded-3xl p-2 glow-border">
                <Image
                  src="https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=800&q=80"
                  alt="AI Dashboard"
                  width={800}
                  height={500}
                  className="rounded-2xl w-full h-auto"
                  priority
                  sizes="(max-width: 768px) 100vw, 50vw"
                />
              </div>
              
              <FloatingCard className="absolute -bottom-6 -left-6 glass rounded-2xl p-4" delay={0.8}>
                <div className="flex items-center gap-3">
                  <div className="h-12 w-12 rounded-full bg-gradient-to-r from-[#4cc9f0] to-[#4361ee] flex items-center justify-center">
                    <span className="text-white font-bold">95%</span>
                  </div>
                  <div>
                    <p className="text-white font-semibold">Success Rate</p>
                    <p className="text-white/60 text-sm">Proposal Wins</p>
                  </div>
                </div>
              </FloatingCard>

              <FloatingCard className="absolute -top-6 -right-6 glass rounded-2xl p-4" delay={1}>
                <div className="flex items-center gap-3">
                  <div className="h-10 w-10 rounded-full bg-gradient-to-r from-[#4361ee] to-[#4cc9f0] flex items-center justify-center">
                    <span className="text-white text-lg">🤖</span>
                  </div>
                  <div>
                    <p className="text-white font-semibold">AI Powered</p>
                    <p className="text-white/60 text-sm">Smart Proposals</p>
                  </div>
                </div>
              </FloatingCard>
            </motion.div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}

export default memo(HomeHero);
