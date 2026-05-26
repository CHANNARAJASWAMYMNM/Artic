'use server';

import { createClient as createSupabaseClient } from '@supabase/supabase-js';
import { createClient } from '@/utils/supabase/server';
import { revalidatePath } from 'next/cache';

// Initialize the Supabase Admin Client using the Service Role Key
// This client bypasses RLS and can perform destructive auth actions
const supabaseAdmin = createSupabaseClient(
  process.env.NEXT_PUBLIC_SUPABASE_URL!,
  process.env.SUPABASE_SERVICE_ROLE_KEY!
);

/**
 * Helper to securely check if the requester is an Admin
 */
async function verifyAdminStatus() {
  const supabase = await createClient(); // Standard user client
  const { data: { user } } = await supabase.auth.getUser();
  
  if (!user) throw new Error('Unauthorized: You must be logged in.');

  const { data: profile } = await supabase
    .from('artisans')
    .select('role')
    .eq('id', user.id)
    .single();

  if (!profile || profile.role !== 'Admin') {
    throw new Error('Forbidden: You are not an administrator.');
  }

  return user;
}

/**
 * Server Action: Update a user's role securely
 */
export async function updateUserRole(targetUserId: string, newRole: string) {
  try {
    await verifyAdminStatus();

    // Perform the update using the admin client
    const { error } = await supabaseAdmin
      .from('artisans')
      .update({ role: newRole })
      .eq('id', targetUserId);

    if (error) throw error;
    
    revalidatePath('/dashboard/admin');
    return { success: true };
  } catch (error: any) {
    return { success: false, error: error.message };
  }
}

/**
 * Server Action: Permanently delete a user from Auth and the database
 */
export async function deleteUserAccount(targetUserId: string) {
  try {
    const requestingUser = await verifyAdminStatus();

    // Prevent admins from deleting themselves
    if (requestingUser.id === targetUserId) {
      throw new Error('You cannot delete your own admin account.');
    }

    // 1. Delete from Auth (This cascades to public.artisans if foreign keys are set up right)
    const { error: authError } = await supabaseAdmin.auth.admin.deleteUser(targetUserId);
    
    if (authError) throw authError;

    // 2. Just to be completely sure, forcefully delete from the public.artisans table
    // (In case the cascade isn't configured, we delete the profile explicitly)
    await supabaseAdmin
      .from('artisans')
      .delete()
      .eq('id', targetUserId);

    // 3. Delete their products (Cascade should handle this, but explicit cleanup is safe)
    await supabaseAdmin
      .from('products')
      .delete()
      .eq('seller_id', targetUserId);

    revalidatePath('/dashboard/admin');
    return { success: true };
  } catch (error: any) {
    return { success: false, error: error.message };
  }
}
