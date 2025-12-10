'use client';

import { memo } from 'react';
import { motion } from 'framer-motion';
import { TrendingUp, Users, DollarSign, CheckCircle } from 'lucide-react';
import Image from 'next/image';
import { usePrefersReducedMotion } from '@/hooks';

const stats = [
  { icon: TrendingUp, label: 'Performance Tracking', value: '+45%' },
  { icon: Users, label: 'Client Growth', value: '+120' },
  { icon: DollarSign, label: 'Revenue Increase', value: '+68%' },
  { icon: CheckCircle, label: 'Success Rate', value: '95%' },
] as const;

const StatCard = memo(function StatCard({ 
  stat, 
  index 
}: { 
  stat: typeof stats[number]; 
  index: number;
}) {
  const prefersReducedMotion = usePrefersReducedMotion();
  const Icon = stat.icon;

  return (
    <motion.div
      initial={prefersReducedMotion ? {} : { opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ delay: index * 0.1, duration: 0.5 }}
      className="glass rounded-xl p-4 flex items-center gap-3"
    >
      <div className="h-10 w-10 rounded-lg bg-gradient-to-r from-[#4cc9f0] to-[#4361ee] flex items-center justify-center flex-shrink-0">
        <Icon className="h-5 w-5 text-white" />
      </div>
      <div>
        <p className="text-white font-semibold">{stat.value}</p>
        <p className="text-white/60 text-sm">{stat.label}</p>
      </div>
    </motion.div>
  );
});

function DashboardPreview() {
  const prefersReducedMotion = usePrefersReducedMotion();

  return (
    <section className="relative py-24 px-4 overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-b from-[#0f172a] to-[#1e1b4b]/30" />

      <div className="relative z-10 max-w-7xl mx-auto">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          <motion.div
            initial={prefersReducedMotion ? {} : { opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="order-2 lg:order-1"
          >
            <span className="glass px-4 py-2 rounded-full text-sm text-white/80 inline-block mb-4">
              📊 Dashboard Preview
            </span>
            <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-white mb-6">
              Track Performance,{' '}
              <span className="gradient-text">Measure Success</span>{' '}
              & Boost Conversions
            </h2>
            <p className="text-lg text-white/60 mb-8">
              Get real-time insights into your freelance business with our comprehensive analytics dashboard. Monitor proposals, track wins, and optimize your strategy.
            </p>

            <div className="grid sm:grid-cols-2 gap-4">
              {stats.map((stat, index) => (
                <StatCard key={stat.label} stat={stat} index={index} />
              ))}
            </div>
          </motion.div>

          <motion.div
            initial={prefersReducedMotion ? {} : { opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="order-1 lg:order-2"
          >
            <motion.div
              animate={prefersReducedMotion ? {} : { y: [0, -15, 0] }}
              transition={{ duration: 5, repeat: Infinity, ease: 'easeInOut' }}
              className="relative"
            >
              <div className="relative rounded-3xl p-[3px] bg-gradient-to-r from-[#4cc9f0] via-[#4361ee] to-[#4cc9f0] glow-border">
                <div className="bg-[#0f172a] rounded-3xl p-2">
                  <Image
                    src="https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=800&q=80"
                    alt="Dashboard Preview"
                    width={800}
                    height={500}
                    className="rounded-2xl w-full h-auto"
                    loading="lazy"
                    sizes="(max-width: 768px) 100vw, 50vw"
                  />
                </div>
              </div>

              <motion.div
                initial={prefersReducedMotion ? {} : { opacity: 0, scale: 0.8 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ delay: 0.5, duration: 0.5 }}
                className="absolute -bottom-4 -left-4 glass rounded-xl p-3"
              >
                <div className="flex items-center gap-2">
                  <div className="h-8 w-8 rounded-full bg-green-500/20 flex items-center justify-center">
                    <TrendingUp className="h-4 w-4 text-green-400" />
                  </div>
                  <span className="text-white text-sm font-medium">Live Analytics</span>
                </div>
              </motion.div>

              <motion.div
                initial={prefersReducedMotion ? {} : { opacity: 0, scale: 0.8 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ delay: 0.7, duration: 0.5 }}
                className="absolute -top-4 -right-4 glass rounded-xl p-3"
              >
                <div className="flex items-center gap-2">
                  <div className="h-8 w-8 rounded-full bg-[#4cc9f0]/20 flex items-center justify-center">
                    <span className="text-[#4cc9f0] text-sm">🚀</span>
                  </div>
                  <span className="text-white text-sm font-medium">Real-time</span>
                </div>
              </motion.div>
            </motion.div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}

export default memo(DashboardPreview);
