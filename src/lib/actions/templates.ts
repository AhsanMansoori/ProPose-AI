'use server';

import { createClient, getUser } from '@/lib/supabase/server';
import { revalidatePath } from 'next/cache';
import type { Template, ApiResponse } from '@/types';

export async function getTemplates(): Promise<ApiResponse<Template[]>> {
  try {
    const user = await getUser();
    if (!user) {
      return { error: 'Unauthorized' };
    }

    const supabase = await createClient();
    
    const { data, error } = await supabase
      .from('templates')
      .select('*')
      .eq('user_id', user.id)
      .order('updated_at', { ascending: false });

    if (error) {
      return { error: error.message };
    }

    return { data: data || [] };
  } catch (error) {
    console.error('Error fetching templates:', error);
    return { error: 'Failed to fetch templates' };
  }
}

export async function saveTemplate(
  name: string,
  content: string,
  category: string
): Promise<ApiResponse<Template>> {
  try {
    const user = await getUser();
    if (!user) {
      return { error: 'Unauthorized' };
    }

    const supabase = await createClient();
    
    const { data, error } = await supabase
      .from('templates')
      .insert({
        user_id: user.id,
        name,
        content,
        category,
        usage_count: 0,
      })
      .select()
      .single();

    if (error) {
      return { error: error.message };
    }

    revalidatePath('/dashboard/templates');
    
    return { data };
  } catch (error) {
    console.error('Error saving template:', error);
    return { error: 'Failed to save template' };
  }
}

export async function updateTemplate(
  id: string,
  updates: Partial<Pick<Template, 'name' | 'content' | 'category'>>
): Promise<ApiResponse<Template>> {
  try {
    const user = await getUser();
    if (!user) {
      return { error: 'Unauthorized' };
    }

    const supabase = await createClient();
    
    const { data, error } = await supabase
      .from('templates')
      .update({
        ...updates,
        updated_at: new Date().toISOString(),
      })
      .eq('id', id)
      .eq('user_id', user.id)
      .select()
      .single();

    if (error) {
      return { error: error.message };
    }

    revalidatePath('/dashboard/templates');
    
    return { data };
  } catch (error) {
    console.error('Error updating template:', error);
    return { error: 'Failed to update template' };
  }
}

export async function deleteTemplate(id: string): Promise<ApiResponse<void>> {
  try {
    const user = await getUser();
    if (!user) {
      return { error: 'Unauthorized' };
    }

    const supabase = await createClient();
    
    const { error } = await supabase
      .from('templates')
      .delete()
      .eq('id', id)
      .eq('user_id', user.id);

    if (error) {
      return { error: error.message };
    }

    revalidatePath('/dashboard/templates');
    
    return { message: 'Template deleted successfully' };
  } catch (error) {
    console.error('Error deleting template:', error);
    return { error: 'Failed to delete template' };
  }
}

export async function incrementTemplateUsage(id: string): Promise<void> {
  try {
    const user = await getUser();
    if (!user) return;

    const supabase = await createClient();
    
    await supabase.rpc('increment_template_usage', { template_id: id });
  } catch (error) {
    console.error('Error incrementing template usage:', error);
  }
}
