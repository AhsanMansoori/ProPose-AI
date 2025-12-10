'use client';

import { memo, useMemo } from 'react';
import { motion } from 'framer-motion';
import { 
  FileText, 
  UserCheck, 
  Bell, 
  Briefcase, 
  BarChart3, 
  Target,
  LucideIcon
} from 'lucide-react';
import { FEATURES, STAGGER_CONTAINER, FADE_IN_UP } from '@/lib/constants';
import { usePrefersReducedMotion } from '@/hooks';

const iconMap: Record<string, LucideIcon> = {
  FileText,
  UserCheck,
  Bell,
  Briefcase,
  BarChart3,
  Target,
};

const FeatureCard = memo(function FeatureCard({ 
  feature, 
  index 
}: { 
  feature: typeof FEATURES[number]; 
  index: number;
}) {
  const Icon = iconMap[feature.icon];
  const prefersReducedMotion = usePrefersReducedMotion();

  return (
    <motion.div
      variants={FADE_IN_UP}
      whileHover={prefersReducedMotion ? {} : { 
        y: -10, 
        boxShadow: '0 20px 40px rgba(76, 201, 240, 0.15)',
      }}
      className="glass rounded-2xl p-6 cursor-pointer transition-shadow duration-300"
    >
      <motion.div
        whileHover={prefersReducedMotion ? {} : { scale: 1.1, rotate: 5 }}
        transition={{ type: 'spring', stiffness: 300 }}
        className="h-14 w-14 rounded-xl bg-gradient-to-r from-[#4cc9f0] to-[#4361ee] flex items-center justify-center mb-4"
      >
        <Icon className="h-7 w-7 text-white" />
      </motion.div>
      <h3 className="text-xl font-semibold text-white mb-2">
        {feature.title}
      </h3>
      <p className="text-white/60">
        {feature.description}
      </p>
    </motion.div>
  );
});

function HomeFeatures() {
  const prefersReducedMotion = usePrefersReducedMotion();

  const containerVariants = useMemo(() => 
    prefersReducedMotion ? {} : STAGGER_CONTAINER
  , [prefersReducedMotion]);

  return (
    <section id="features" className="relative py-24 px-4 overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-b from-[#0f172a] via-[#1e1b4b]/50 to-[#0f172a]" />
      
      <motion.div
        animate={prefersReducedMotion ? {} : {
          scale: [1, 1.3, 1],
          opacity: [0.2, 0.4, 0.2],
        }}
        transition={{ duration: 10, repeat: Infinity, ease: 'easeInOut' }}
        className="absolute top-1/2 left-0 w-72 h-72 bg-[#4cc9f0]/10 rounded-full blur-3xl"
      />
      <motion.div
        animate={prefersReducedMotion ? {} : {
          scale: [1.3, 1, 1.3],
          opacity: [0.2, 0.4, 0.2],
        }}
        transition={{ duration: 10, repeat: Infinity, ease: 'easeInOut', delay: 3 }}
        className="absolute top-1/3 right-0 w-72 h-72 bg-[#4361ee]/10 rounded-full blur-3xl"
      />

      <div className="relative z-10 max-w-7xl mx-auto">
        <motion.div
          initial={prefersReducedMotion ? {} : { opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <span className="glass px-4 py-2 rounded-full text-sm text-white/80 inline-block mb-4">
            ⚡ Powerful Features
          </span>
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-white mb-4">
            Everything You Need to{' '}
            <span className="gradient-text">Succeed</span>
          </h2>
          <p className="text-lg text-white/60 max-w-2xl mx-auto">
            Our comprehensive suite of tools helps you win more clients and grow your freelance business.
          </p>
        </motion.div>

        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          className="grid md:grid-cols-2 lg:grid-cols-3 gap-6"
        >
          {FEATURES.map((feature, index) => (
            <FeatureCard key={feature.title} feature={feature} index={index} />
          ))}
        </motion.div>
      </div>
    </section>
  );
}

export default memo(HomeFeatures);
