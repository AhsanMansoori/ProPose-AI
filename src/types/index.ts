// User Types
export interface User {
  id: string;
  email: string;
  full_name?: string;
  avatar_url?: string;
  created_at: string;
  updated_at: string;
}

export interface UserProfile extends User {
  title?: string;
  bio?: string;
  skills?: string[];
  hourly_rate?: number;
  availability?: 'available' | 'busy' | 'unavailable';
}

// Proposal Types
export interface Proposal {
  id: string;
  user_id: string;
  title: string;
  content: string;
  job_title: string;
  job_description: string;
  tone: ProposalTone;
  status: ProposalStatus;
  client_name?: string;
  amount?: number;
  created_at: string;
  updated_at: string;
}

export type ProposalTone = 'professional' | 'friendly' | 'formal' | 'casual';
export type ProposalStatus = 'draft' | 'sent' | 'pending' | 'accepted' | 'rejected';

export interface ProposalInput {
  jobTitle: string;
  jobDescription: string;
  requirements: string;
  tone: ProposalTone;
}

// Template Types
export interface Template {
  id: string;
  user_id: string;
  name: string;
  content: string;
  category: string;
  usage_count: number;
  created_at: string;
  updated_at: string;
}

// Portfolio Types
export interface PortfolioProject {
  id: string;
  user_id: string;
  title: string;
  description: string;
  category: string;
  image_url: string;
  technologies: string[];
  project_url?: string;
  views: number;
  order: number;
  created_at: string;
  updated_at: string;
}

// Job Alert Types
export interface JobAlert {
  id: string;
  user_id: string;
  name: string;
  keywords: string[];
  frequency: 'daily' | 'weekly' | 'instant';
  active: boolean;
  match_count: number;
  created_at: string;
  updated_at: string;
}

export interface Job {
  id: string;
  title: string;
  description: string;
  budget_min: number;
  budget_max: number;
  skills: string[];
  posted_at: string;
  proposals_count: number;
  match_percentage: number;
  client: {
    name: string;
    rating: number;
    jobs_posted: number;
  };
}

// Analytics Types
export interface DashboardStats {
  proposals_sent: number;
  proposals_change: string;
  win_rate: number;
  win_rate_change: string;
  portfolio_views: number;
  views_change: string;
  active_alerts: number;
  alerts_change: string;
}

// API Response Types
export interface ApiResponse<T> {
  data?: T;
  error?: string;
  message?: string;
}

export interface PaginatedResponse<T> {
  data: T[];
  total: number;
  page: number;
  limit: number;
  hasMore: boolean;
}

// Form Types
export interface FormState {
  isLoading: boolean;
  error: string | null;
  success: boolean;
}

// Notification Types
export interface Notification {
  id: string;
  user_id: string;
  title: string;
  message: string;
  type: 'info' | 'success' | 'warning' | 'error';
  read: boolean;
  created_at: string;
}

// Settings Types
export interface UserSettings {
  email_notifications: boolean;
  push_notifications: boolean;
  job_alerts: boolean;
  proposal_updates: boolean;
  theme: 'light' | 'dark' | 'system';
}

// Testimonial Type
export interface Testimonial {
  name: string;
  role: string;
  avatar: string;
  content: string;
  rating: number;
}
