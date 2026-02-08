// src/services/userService.js
import { supabase } from '../config/supabaseClient';

/**
 * User Profile Service
 * Handles user profile operations with Supabase
 */

// Get user profile
export const getUserProfile = async () => {
  const { data: { user } } = await supabase.auth.getUser();
  
  if (!user) {
    return { data: null, error: new Error('User not authenticated') };
  }

  const { data, error } = await supabase
    .from('user_profiles')
    .select('*')
    .eq('id', user.id)
    .single();

  if (error) {
    console.error('Error fetching user profile:', error);
    return { data: null, error };
  }

  return { data, error: null };
};

// Update user profile
export const updateUserProfile = async (updates) => {
  const { data: { user } } = await supabase.auth.getUser();
  
  if (!user) {
    return { data: null, error: new Error('User not authenticated') };
  }

  const { data, error } = await supabase
    .from('user_profiles')
    .update(updates)
    .eq('id', user.id)
    .select()
    .single();

  if (error) {
    console.error('Error updating user profile:', error);
    return { data: null, error };
  }

  return { data, error: null };
};

// Update user email
export const updateUserEmail = async (newEmail) => {
  const { data, error } = await supabase.auth.updateUser({
    email: newEmail
  });

  if (error) {
    console.error('Error updating email:', error);
    return { data: null, error };
  }

  return { data, error: null };
};

// Update user password
export const updateUserPassword = async (newPassword) => {
  const { data, error } = await supabase.auth.updateUser({
    password: newPassword
  });

  if (error) {
    console.error('Error updating password:', error);
    return { data: null, error };
  }

  return { data, error: null };
};

// Delete user account
export const deleteUserAccount = async () => {
  try {
    // Get current user
    const { data: { user } } = await supabase.auth.getUser();
    
    if (!user) {
      return { error: new Error('User not authenticated') };
    }

    // Delete user profile (calculations will cascade delete due to foreign key)
    const { error: profileError } = await supabase
      .from('user_profiles')
      .delete()
      .eq('id', user.id);

    if (profileError) {
      console.error('Error deleting profile:', profileError);
      return { error: profileError };
    }

    // Sign out
    await supabase.auth.signOut();

    return { error: null };
  } catch (error) {
    console.error('Error deleting account:', error);
    return { error };
  }
};

// Get account statistics
export const getAccountStats = async () => {
  const { data: { user } } = await supabase.auth.getUser();
  
  if (!user) {
    return { data: null, error: new Error('User not authenticated') };
  }

  try {
    // Get total calculations
    const { count: totalCalculations } = await supabase
      .from('calculations')
      .select('*', { count: 'exact', head: true })
      .eq('user_id', user.id);

    // Get first calculation date
    const { data: firstCalc } = await supabase
      .from('calculations')
      .select('created_at')
      .eq('user_id', user.id)
      .order('created_at', { ascending: true })
      .limit(1)
      .single();

    // Get latest calculation
    const { data: latestCalc } = await supabase
      .from('calculations')
      .select('*')
      .eq('user_id', user.id)
      .order('created_at', { ascending: false })
      .limit(1)
      .single();

    const stats = {
      totalCalculations: totalCalculations || 0,
      memberSince: user.created_at,
      firstCalculationDate: firstCalc?.created_at || null,
      latestCalculation: latestCalc || null
    };

    return { data: stats, error: null };
  } catch (error) {
    console.error('Error fetching account stats:', error);
    return { data: null, error };
  }
};

// Export user data (for GDPR compliance)
export const exportUserData = async () => {
  const { data: { user } } = await supabase.auth.getUser();
  
  if (!user) {
    return { data: null, error: new Error('User not authenticated') };
  }

  try {
    // Get user profile
    const { data: profile } = await supabase
      .from('user_profiles')
      .select('*')
      .eq('id', user.id)
      .single();

    // Get all calculations
    const { data: calculations } = await supabase
      .from('calculations')
      .select('*')
      .eq('user_id', user.id)
      .order('created_at', { ascending: true });

    const exportData = {
      user: {
        id: user.id,
        email: user.email,
        created_at: user.created_at
      },
      profile,
      calculations,
      exportedAt: new Date().toISOString()
    };

    return { data: exportData, error: null };
  } catch (error) {
    console.error('Error exporting user data:', error);
    return { data: null, error };
  }
};

// Download export as JSON file
export const downloadUserDataExport = async () => {
  const { data, error } = await exportUserData();
  
  if (error || !data) {
    console.error('Error exporting data:', error);
    return;
  }

  const jsonString = JSON.stringify(data, null, 2);
  const blob = new Blob([jsonString], { type: 'application/json' });
  const url = URL.createObjectURL(blob);
  
  const link = document.createElement('a');
  link.href = url;
  link.download = `user-data-export-${new Date().toISOString()}.json`;
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
  URL.revokeObjectURL(url);
};
