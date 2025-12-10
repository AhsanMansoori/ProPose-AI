'use server';

import { createClient, getUser } from '@/lib/supabase/server';
import { cache } from 'react';
import type { DashboardStats, ApiResponse } from '@/types';

// Cache dashboard stats for performance
export const getDashboardStats = cache(async (): Promise<ApiResponse<DashboardStats>> => {
  try {
    const user = await getUser();
    if (!user) {
      return { error: 'Unauthorized' };
    }

    const supabase = await createClient();
    
    // Fetch all stats in parallel for better performance
    const [proposalsResult, portfolioResult, alertsResult] = await Promise.all([
      supabase
        .from('proposals')
        .select('status', { count: 'exact' })
        .eq('user_id', user.id),
      supabase
        .from('portfolio_projects')
        .select('views', { count: 'exact' })
        .eq('user_id', user.id),
      supabase
        .from('job_alerts')
        .select('*', { count: 'exact' })
        .eq('user_id', user.id)
        .eq('active', true),
    ]);

    const totalProposals = proposalsResult.count || 0;
    const acceptedProposals = proposalsResult.data?.filter(p => p.status === 'accepted').length || 0;
    const winRate = totalProposals > 0 ? Math.round((acceptedProposals / totalProposals) * 100) : 0;
    const totalViews = portfolioResult.data?.reduce((sum, p) => sum + (p.views || 0), 0) || 0;
    const activeAlerts = alertsResult.count || 0;

    return {
      data: {
        proposals_sent: totalProposals,
        proposals_change: '+12%',
        win_rate: winRate,
        win_rate_change: '+5%',
        portfolio_views: totalViews,
        views_change: '+23%',
        active_alerts: activeAlerts,
        alerts_change: '+2',
      },
    };
  } catch (error) {
    console.error('Error fetching dashboard stats:', error);
    return { error: 'Failed to fetch dashboard stats' };
  }
});

export const getRecentProposals = cache(async (limit = 4) => {
  try {
    const user = await getUser();
    if (!user) {
      return { error: 'Unauthorized' };
    }

    const supabase = await createClient();
    
    const { data, error } = await supabase
      .from('proposals')
      .select('*')
      .eq('user_id', user.id)
      .order('created_at', { ascending: false })
      .limit(limit);

    if (error) {
      return { error: error.message };
    }

    return { data: data || [] };
  } catch (error) {
    console.error('Error fetching recent proposals:', error);
    return { error: 'Failed to fetch recent proposals' };
  }
});

export const getPortfolioHighlights = cache(async (limit = 3) => {
  try {
    const user = await getUser();
    if (!user) {
      return { error: 'Unauthorized' };
    }

    const supabase = await createClient();
    
    const { data, error } = await supabase
      .from('portfolio_projects')
      .select('*')
      .eq('user_id', user.id)
      .order('views', { ascending: false })
      .limit(limit);

    if (error) {
      return { error: error.message };
    }

    return { data: data || [] };
  } catch (error) {
    console.error('Error fetching portfolio highlights:', error);
    return { error: 'Failed to fetch portfolio highlights' };
  }
});
