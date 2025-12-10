'use server';

import { createClient, getUser } from '@/lib/supabase/server';
import { revalidatePath } from 'next/cache';
import type { Proposal, ProposalInput, ApiResponse } from '@/types';

export async function generateProposal(input: ProposalInput): Promise<ApiResponse<string>> {
  try {
    const user = await getUser();
    if (!user) {
      return { error: 'Unauthorized' };
    }

    // AI generation logic would go here
    // For now, return a template-based proposal
    const proposal = `Dear Hiring Manager,

I am excited to submit my proposal for the ${input.jobTitle} position. With extensive experience in the field and a proven track record of delivering exceptional results, I am confident in my ability to exceed your expectations.

Project Understanding:
${input.jobDescription}

My Approach:
Based on the requirements you've outlined, I propose a comprehensive solution that addresses each key point:

${input.requirements.split('\n').filter(Boolean).map((req, i) => `${i + 1}. ${req}`).join('\n')}

Why Choose Me:
• Proven expertise with similar projects
• Clear communication throughout the project lifecycle
• Commitment to quality and timely delivery
• Flexible and collaborative approach

Timeline & Deliverables:
I can begin immediately and deliver the project within the agreed timeframe, with regular updates and milestones to ensure we stay on track.

I look forward to the opportunity to work with you on this exciting project. Please feel free to reach out if you have any questions or would like to discuss the proposal further.

Best regards`;

    return { data: proposal };
  } catch (error) {
    console.error('Error generating proposal:', error);
    return { error: 'Failed to generate proposal' };
  }
}

export async function saveProposal(
  title: string,
  content: string,
  jobTitle: string,
  jobDescription: string,
  tone: string
): Promise<ApiResponse<Proposal>> {
  try {
    const user = await getUser();
    if (!user) {
      return { error: 'Unauthorized' };
    }

    const supabase = await createClient();
    
    const { data, error } = await supabase
      .from('proposals')
      .insert({
        user_id: user.id,
        title,
        content,
        job_title: jobTitle,
        job_description: jobDescription,
        tone,
        status: 'draft',
      })
      .select()
      .single();

    if (error) {
      return { error: error.message };
    }

    revalidatePath('/dashboard');
    revalidatePath('/dashboard/proposals');
    
    return { data };
  } catch (error) {
    console.error('Error saving proposal:', error);
    return { error: 'Failed to save proposal' };
  }
}

export async function getProposals(): Promise<ApiResponse<Proposal[]>> {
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
      .order('created_at', { ascending: false });

    if (error) {
      return { error: error.message };
    }

    return { data: data || [] };
  } catch (error) {
    console.error('Error fetching proposals:', error);
    return { error: 'Failed to fetch proposals' };
  }
}

export async function deleteProposal(id: string): Promise<ApiResponse<void>> {
  try {
    const user = await getUser();
    if (!user) {
      return { error: 'Unauthorized' };
    }

    const supabase = await createClient();
    
    const { error } = await supabase
      .from('proposals')
      .delete()
      .eq('id', id)
      .eq('user_id', user.id);

    if (error) {
      return { error: error.message };
    }

    revalidatePath('/dashboard');
    revalidatePath('/dashboard/proposals');
    
    return { message: 'Proposal deleted successfully' };
  } catch (error) {
    console.error('Error deleting proposal:', error);
    return { error: 'Failed to delete proposal' };
  }
}
