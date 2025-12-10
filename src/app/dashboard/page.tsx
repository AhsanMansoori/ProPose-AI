import { Suspense } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { 
  FileText, 
  TrendingUp, 
  Eye, 
  Bell, 
  ArrowRight,
  Clock,
  CheckCircle2,
  XCircle
} from 'lucide-react';
import Link from 'next/link';
import Image from 'next/image';
import { createClient } from '../../../supabase/server';
import { redirect } from 'next/navigation';
import { SkeletonStats, SkeletonTable, SkeletonCard } from '@/components/ui/skeleton-card';

// Static data for demo - in production, fetch from database
const stats = [
  {
    title: 'Proposals Sent',
    value: '24',
    change: '+12%',
    icon: FileText,
  },
  {
    title: 'Win Rate',
    value: '68%',
    change: '+5%',
    icon: TrendingUp,
  },
  {
    title: 'Portfolio Views',
    value: '1,234',
    change: '+23%',
    icon: Eye,
  },
  {
    title: 'Active Alerts',
    value: '8',
    change: '+2',
    icon: Bell,
  },
];

const recentProposals = [
  {
    id: 1,
    title: 'E-commerce Website Redesign',
    client: 'TechCorp Inc.',
    status: 'pending',
    date: '2 hours ago',
    amount: '$5,000',
  },
  {
    id: 2,
    title: 'Mobile App Development',
    client: 'StartupXYZ',
    status: 'accepted',
    date: '1 day ago',
    amount: '$12,000',
  },
  {
    id: 3,
    title: 'Brand Identity Design',
    client: 'Creative Agency',
    status: 'rejected',
    date: '3 days ago',
    amount: '$3,500',
  },
  {
    id: 4,
    title: 'SEO Optimization',
    client: 'Marketing Pro',
    status: 'pending',
    date: '5 days ago',
    amount: '$2,000',
  },
];

const activeJobs = [
  {
    id: 1,
    title: 'Full Stack Developer Needed',
    budget: '$8,000 - $15,000',
    posted: '2 hours ago',
    proposals: 12,
    match: 95,
  },
  {
    id: 2,
    title: 'UI/UX Designer for SaaS Platform',
    budget: '$5,000 - $10,000',
    posted: '5 hours ago',
    proposals: 8,
    match: 88,
  },
  {
    id: 3,
    title: 'React Developer for Dashboard',
    budget: '$3,000 - $6,000',
    posted: '1 day ago',
    proposals: 15,
    match: 92,
  },
];

const portfolioHighlights = [
  {
    id: 1,
    title: 'E-commerce Platform',
    category: 'Web Development',
    views: 234,
    image: 'https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=400&q=80',
  },
  {
    id: 2,
    title: 'Mobile Banking App',
    category: 'Mobile Design',
    views: 189,
    image: 'https://images.unsplash.com/photo-1551650975-87deedd944c3?w=400&q=80',
  },
  {
    id: 3,
    title: 'Brand Identity System',
    category: 'Branding',
    views: 156,
    image: 'https://images.unsplash.com/photo-1561070791-2526d30994b5?w=400&q=80',
  },
];

function getStatusIcon(status: string) {
  switch (status) {
    case 'accepted':
      return <CheckCircle2 className="h-4 w-4 text-green-500" />;
    case 'rejected':
      return <XCircle className="h-4 w-4 text-red-500" />;
    default:
      return <Clock className="h-4 w-4 text-yellow-500" />;
  }
}

function getStatusBadge(status: string) {
  const variants: Record<string, 'default' | 'secondary' | 'destructive'> = {
    pending: 'secondary',
    accepted: 'default',
    rejected: 'destructive',
  };
  return (
    <Badge variant={variants[status] || 'default'} className="capitalize">
      {status}
    </Badge>
  );
}

// Stats Grid Component
function StatsGrid() {
  return (
    <section className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
      {stats.map((stat) => {
        const Icon = stat.icon;
        return (
          <Card key={stat.title} className="border-border">
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">{stat.title}</CardTitle>
              <Icon className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">{stat.value}</div>
              <p className="text-xs text-muted-foreground mt-1">
                <span className="text-green-600 font-medium">{stat.change}</span> from last month
              </p>
            </CardContent>
          </Card>
        );
      })}
    </section>
  );
}

// Recent Proposals Component
function RecentProposals() {
  return (
    <Card className="border-border">
      <CardHeader>
        <CardTitle>Recent Proposals</CardTitle>
        <CardDescription>Your latest proposal submissions</CardDescription>
      </CardHeader>
      <CardContent>
        <div className="space-y-4">
          {recentProposals.map((proposal) => (
            <div
              key={proposal.id}
              className="flex items-center justify-between p-4 rounded-lg border border-border hover:bg-accent/50 transition-colors"
            >
              <div className="flex items-start gap-3 flex-1">
                {getStatusIcon(proposal.status)}
                <div className="flex-1 min-w-0">
                  <p className="font-medium truncate">{proposal.title}</p>
                  <p className="text-sm text-muted-foreground">{proposal.client}</p>
                </div>
              </div>
              <div className="flex items-center gap-3">
                <div className="text-right">
                  <p className="font-semibold">{proposal.amount}</p>
                  <p className="text-xs text-muted-foreground">{proposal.date}</p>
                </div>
                {getStatusBadge(proposal.status)}
              </div>
            </div>
          ))}
        </div>
        <Link href="/dashboard/proposals">
          <Button variant="ghost" className="w-full mt-4">
            View All Proposals
          </Button>
        </Link>
      </CardContent>
    </Card>
  );
}

// Active Jobs Component
function ActiveJobs() {
  return (
    <Card className="border-border">
      <CardHeader>
        <CardTitle>Active Job Matches</CardTitle>
        <CardDescription>Jobs matching your skills and preferences</CardDescription>
      </CardHeader>
      <CardContent>
        <div className="space-y-4">
          {activeJobs.map((job) => (
            <div
              key={job.id}
              className="p-4 rounded-lg border border-border hover:bg-accent/50 transition-colors"
            >
              <div className="flex items-start justify-between mb-2">
                <h4 className="font-medium">{job.title}</h4>
                <Badge variant="secondary" className="ml-2">
                  {job.match}% match
                </Badge>
              </div>
              <div className="flex items-center justify-between text-sm text-muted-foreground">
                <span>{job.budget}</span>
                <span>{job.proposals} proposals</span>
              </div>
              <p className="text-xs text-muted-foreground mt-2">{job.posted}</p>
            </div>
          ))}
        </div>
        <Link href="/dashboard/jobs">
          <Button variant="ghost" className="w-full mt-4">
            View All Jobs
          </Button>
        </Link>
      </CardContent>
    </Card>
  );
}

// Portfolio Highlights Component
function PortfolioHighlights() {
  return (
    <Card className="border-border">
      <CardHeader>
        <CardTitle>Portfolio Highlights</CardTitle>
        <CardDescription>Your most viewed projects</CardDescription>
      </CardHeader>
      <CardContent>
        <div className="grid gap-4 md:grid-cols-3">
          {portfolioHighlights.map((project) => (
            <div
              key={project.id}
              className="group relative overflow-hidden rounded-lg border border-border hover:shadow-lg transition-all"
            >
              <div className="aspect-video overflow-hidden relative">
                <Image
                  src={project.image}
                  alt={project.title}
                  fill
                  className="object-cover transition-transform group-hover:scale-105"
                  sizes="(max-width: 768px) 100vw, 33vw"
                  loading="lazy"
                />
              </div>
              <div className="p-4">
                <h4 className="font-medium mb-1">{project.title}</h4>
                <div className="flex items-center justify-between text-sm">
                  <span className="text-muted-foreground">{project.category}</span>
                  <span className="flex items-center gap-1 text-muted-foreground">
                    <Eye className="h-3 w-3" />
                    {project.views}
                  </span>
                </div>
              </div>
            </div>
          ))}
        </div>
        <Link href="/dashboard/portfolio">
          <Button variant="ghost" className="w-full mt-4">
            View Full Portfolio
          </Button>
        </Link>
      </CardContent>
    </Card>
  );
}

export default async function Dashboard() {
  const supabase = await createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();

  if (!user) {
    return redirect('/sign-in');
  }

  return (
    <div className="container mx-auto p-6 space-y-8">
      {/* Hero Section */}
      <section className="relative overflow-hidden rounded-2xl bg-gradient-to-br from-primary/10 via-primary/5 to-background border border-border p-8 md:p-12">
        <div className="relative z-10">
          <h1 className="text-4xl font-bold tracking-tight mb-3">
            Welcome back! 👋
          </h1>
          <p className="text-lg text-muted-foreground mb-6 max-w-2xl">
            Ready to create winning proposals? Let's turn your expertise into opportunities.
          </p>
          <Link href="/dashboard/proposals">
            <Button size="lg" className="gap-2">
              Create New Proposal
              <ArrowRight className="h-4 w-4" />
            </Button>
          </Link>
        </div>
        <div className="absolute right-0 top-0 h-full w-1/3 bg-gradient-to-l from-primary/5 to-transparent" />
      </section>

      {/* Stats Grid */}
      <Suspense fallback={<div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">{[...Array(4)].map((_, i) => <SkeletonStats key={i} />)}</div>}>
        <StatsGrid />
      </Suspense>

      <div className="grid gap-6 lg:grid-cols-2">
        {/* Recent Proposals */}
        <Suspense fallback={<SkeletonCard />}>
          <RecentProposals />
        </Suspense>

        {/* Active Jobs */}
        <Suspense fallback={<SkeletonCard />}>
          <ActiveJobs />
        </Suspense>
      </div>

      {/* Portfolio Highlights */}
      <Suspense fallback={<SkeletonCard />}>
        <PortfolioHighlights />
      </Suspense>
    </div>
  );
}
