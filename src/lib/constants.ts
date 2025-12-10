// App Constants
export const APP_NAME = 'Propose AI' as const;
export const APP_DESCRIPTION = 'AI-Powered Freelancing Assistant for Profile Boosting, Proposals & Analytics' as const;
export const APP_URL = process.env.NEXT_PUBLIC_APP_URL || 'https://proposeai.com';

// Navigation Links
export const NAV_LINKS = [
  { name: 'Home', href: '/' },
  { name: 'Features', href: '#features' },
  { name: 'Pricing', href: '#pricing' },
  { name: 'Login', href: '/sign-in' },
] as const;

export const DASHBOARD_NAV = [
  { name: 'Dashboard', href: '/dashboard', icon: 'LayoutDashboard' },
  { name: 'Proposal Generator', href: '/dashboard/proposals', icon: 'FileText' },
  { name: 'Portfolio Builder', href: '/dashboard/portfolio', icon: 'Briefcase' },
  { name: 'Templates', href: '/dashboard/templates', icon: 'FolderOpen' },
  { name: 'Job Alerts', href: '/dashboard/jobs', icon: 'Bell' },
  { name: 'Settings', href: '/dashboard/settings', icon: 'Settings' },
] as const;

// Pricing Plans
export const PRICING_PLANS = [
  {
    name: 'Starter',
    price: 'Free',
    description: 'Perfect for getting started',
    features: [
      '5 AI proposals per month',
      'Basic profile optimization',
      'Job alerts (limited)',
      'Community support',
    ],
    cta: 'Get Started',
    popular: false,
  },
  {
    name: 'Pro',
    price: '$29',
    period: '/month',
    description: 'Best for active freelancers',
    features: [
      'Unlimited AI proposals',
      'Advanced profile optimization',
      'Unlimited job alerts',
      'Portfolio builder',
      'Gig analytics',
      'Priority support',
    ],
    cta: 'Start Free Trial',
    popular: true,
  },
  {
    name: 'Enterprise',
    price: '$99',
    period: '/month',
    description: 'For agencies and teams',
    features: [
      'Everything in Pro',
      'Team collaboration',
      'Custom integrations',
      'Dedicated account manager',
      'API access',
      'White-label options',
    ],
    cta: 'Contact Sales',
    popular: false,
  },
] as const;

// Features
export const FEATURES = [
  {
    icon: 'FileText',
    title: 'AI Proposal Writer',
    description: 'Generate compelling, personalized proposals in seconds with our advanced AI technology.',
  },
  {
    icon: 'UserCheck',
    title: 'Profile Optimization',
    description: 'Get AI-powered suggestions to enhance your freelance profile and stand out.',
  },
  {
    icon: 'Bell',
    title: 'Job Alerts',
    description: 'Never miss an opportunity with smart job alerts tailored to your skills.',
  },
  {
    icon: 'Briefcase',
    title: 'Portfolio Builder',
    description: 'Create stunning portfolios that showcase your best work professionally.',
  },
  {
    icon: 'BarChart3',
    title: 'Gig Analytics',
    description: 'Track your performance with detailed analytics and insights.',
  },
  {
    icon: 'Target',
    title: 'Skill Tracking',
    description: 'Monitor your skill development and identify areas for growth.',
  },
] as const;

// Animation Variants
export const FADE_IN_UP = {
  hidden: { opacity: 0, y: 20 },
  visible: { opacity: 1, y: 0 },
} as const;

export const STAGGER_CONTAINER = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { staggerChildren: 0.1 },
  },
} as const;

// API Routes
export const API_ROUTES = {
  AUTH: {
    SIGN_IN: '/api/auth/sign-in',
    SIGN_UP: '/api/auth/sign-up',
    SIGN_OUT: '/api/auth/sign-out',
    CALLBACK: '/api/auth/callback',
  },
  PROPOSALS: '/api/proposals',
  TEMPLATES: '/api/templates',
  PORTFOLIO: '/api/portfolio',
  JOBS: '/api/jobs',
} as const;

// Cache Times (in seconds)
export const CACHE_TIMES = {
  SHORT: 60,
  MEDIUM: 300,
  LONG: 3600,
  DAY: 86400,
} as const;
