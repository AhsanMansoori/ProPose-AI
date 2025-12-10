import { z } from 'zod';

// Auth validations
export const signInSchema = z.object({
  email: z.string().email('Please enter a valid email address'),
  password: z.string().min(6, 'Password must be at least 6 characters'),
});

export const signUpSchema = z.object({
  email: z.string().email('Please enter a valid email address'),
  password: z.string().min(8, 'Password must be at least 8 characters'),
  confirmPassword: z.string(),
}).refine((data) => data.password === data.confirmPassword, {
  message: "Passwords don't match",
  path: ['confirmPassword'],
});

// Proposal validations
export const proposalInputSchema = z.object({
  jobTitle: z.string().min(1, 'Job title is required').max(200),
  jobDescription: z.string().min(10, 'Job description must be at least 10 characters').max(5000),
  requirements: z.string().max(2000).optional(),
  tone: z.enum(['professional', 'friendly', 'formal', 'casual']),
});

// Template validations
export const templateSchema = z.object({
  name: z.string().min(1, 'Template name is required').max(100),
  content: z.string().min(10, 'Content must be at least 10 characters').max(10000),
  category: z.string().min(1, 'Category is required').max(50),
});

// Portfolio validations
export const portfolioProjectSchema = z.object({
  title: z.string().min(1, 'Project title is required').max(200),
  description: z.string().max(2000).optional(),
  category: z.string().min(1, 'Category is required').max(50),
  imageUrl: z.string().url('Please enter a valid URL').optional(),
  technologies: z.array(z.string()).max(20).optional(),
  projectUrl: z.string().url('Please enter a valid URL').optional(),
});

// Job alert validations
export const jobAlertSchema = z.object({
  name: z.string().min(1, 'Alert name is required').max(100),
  keywords: z.array(z.string()).min(1, 'At least one keyword is required').max(20),
  frequency: z.enum(['daily', 'weekly', 'instant']),
});

// Profile validations
export const profileSchema = z.object({
  fullName: z.string().min(1, 'Name is required').max(100).optional(),
  title: z.string().max(100).optional(),
  bio: z.string().max(1000).optional(),
  skills: z.array(z.string()).max(50).optional(),
  hourlyRate: z.number().min(0).max(10000).optional(),
  availability: z.enum(['available', 'busy', 'unavailable']).optional(),
});

// Settings validations
export const settingsSchema = z.object({
  emailNotifications: z.boolean(),
  pushNotifications: z.boolean(),
  jobAlerts: z.boolean(),
  proposalUpdates: z.boolean(),
  theme: z.enum(['light', 'dark', 'system']),
});

// Type exports
export type SignInInput = z.infer<typeof signInSchema>;
export type SignUpInput = z.infer<typeof signUpSchema>;
export type ProposalInput = z.infer<typeof proposalInputSchema>;
export type TemplateInput = z.infer<typeof templateSchema>;
export type PortfolioProjectInput = z.infer<typeof portfolioProjectSchema>;
export type JobAlertInput = z.infer<typeof jobAlertSchema>;
export type ProfileInput = z.infer<typeof profileSchema>;
export type SettingsInput = z.infer<typeof settingsSchema>;
