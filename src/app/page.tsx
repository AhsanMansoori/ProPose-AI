import { Suspense } from 'react';
import dynamic from 'next/dynamic';
import HomeNavbar from "@/components/home/HomeNavbar";
import HomeHero from "@/components/home/HomeHero";
import { SkeletonHero } from '@/components/ui/skeleton-card';

// Lazy load below-the-fold components
const HomeFeatures = dynamic(() => import("@/components/home/HomeFeatures"), {
  loading: () => <div className="min-h-[600px] bg-[#0f172a]" />,
});

const DashboardPreview = dynamic(() => import("@/components/home/DashboardPreview"), {
  loading: () => <div className="min-h-[600px] bg-[#0f172a]" />,
});

const HomePricing = dynamic(() => import("@/components/home/HomePricing"), {
  loading: () => <div className="min-h-[600px] bg-[#0f172a]" />,
});

const HomeTestimonials = dynamic(() => import("@/components/home/HomeTestimonials"), {
  loading: () => <div className="min-h-[400px] bg-[#0f172a]" />,
});

const HomeFooter = dynamic(() => import("@/components/home/HomeFooter"), {
  loading: () => <div className="min-h-[300px] bg-[#0f172a]" />,
});

export default function Home() {
  return (
    <div className="min-h-screen bg-[#0f172a]">
      <HomeNavbar />
      <HomeHero />
      <Suspense fallback={<div className="min-h-[600px] bg-[#0f172a]" />}>
        <HomeFeatures />
      </Suspense>
      <Suspense fallback={<div className="min-h-[600px] bg-[#0f172a]" />}>
        <DashboardPreview />
      </Suspense>
      <Suspense fallback={<div className="min-h-[600px] bg-[#0f172a]" />}>
        <HomePricing />
      </Suspense>
      <Suspense fallback={<div className="min-h-[400px] bg-[#0f172a]" />}>
        <HomeTestimonials />
      </Suspense>
      <Suspense fallback={<div className="min-h-[300px] bg-[#0f172a]" />}>
        <HomeFooter />
      </Suspense>
    </div>
  );
}
