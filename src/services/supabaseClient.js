import { createClient } from '@supabase/supabase-js';

// Initialize Supabase client with environment variables
const supabaseUrl = import.meta.env.VITE_SUPABASE_URL;
const supabaseAnonKey = import.meta.env.VITE_SUPABASE_ANON_KEY;

if (!supabaseUrl || !supabaseAnonKey) {
  console.warn(
    'Supabase credentials are not configured. Please set VITE_SUPABASE_URL and VITE_SUPABASE_ANON_KEY in your .env.local file.'
  );
}

export const supabase = createClient(supabaseUrl, supabaseAnonKey);

/**
 * ==========================================
 * AUTHENTICATION FUNCTIONS
 * ==========================================
 */

/**
 * Sign up a new user with email and password
 * @param {string} email - User email
 * @param {string} password - User password
 * @returns {Promise<{data, error}>}
 */
export async function signUpUser(email, password) {
  const { data, error } = await supabase.auth.signUp({
    email,
    password,
  });
  return { data, error };
}

/**
 * Sign in user with email and password
 * @param {string} email - User email
 * @param {string} password - User password
 * @returns {Promise<{data, error}>}
 */
export async function signInUser(email, password) {
  const { data, error } = await supabase.auth.signInWithPassword({
    email,
    password,
  });
  return { data, error };
}

/**
 * Sign in with Google OAuth
 * @param {string} redirectTo - URL to redirect to after authentication
 * @returns {Promise<{data, error}>}
 */
export async function signInWithGoogle(redirectTo = null) {
  const { data, error } = await supabase.auth.signInWithOAuth({
    provider: 'google',
    options: {
      redirectTo: redirectTo || `${window.location.origin}/dashboard`,
    },
  });
  return { data, error };
}

/**
 * Sign in with GitHub OAuth
 * @param {string} redirectTo - URL to redirect to after authentication
 * @returns {Promise<{data, error}>}
 */
export async function signInWithGitHub(redirectTo = null) {
  const { data, error } = await supabase.auth.signInWithOAuth({
    provider: 'github',
    options: {
      redirectTo: redirectTo || `${window.location.origin}/dashboard`,
    },
  });
  return { data, error };
}

/**
 * Sign out the current user
 * @returns {Promise<{error}>}
 */
export async function signOutUser() {
  const { error } = await supabase.auth.signOut();
  return { error };
}

/**
 * Get the current logged-in user
 * @returns {Promise<user>} - User object or null
 */
export async function getCurrentUser() {
  try {
    const { data } = await supabase.auth.getUser();
    return data.user;
  } catch (error) {
    console.error('Error getting current user:', error);
    return null;
  }
}

/**
 * Get the current user session
 * @returns {Promise<session>} - Session object or null
 */
export async function getCurrentSession() {
  try {
    const { data } = await supabase.auth.getSession();
    return data.session;
  } catch (error) {
    console.error('Error getting session:', error);
    return null;
  }
}

/**
 * Listen to auth state changes
 * @param {function} callback - Callback function to handle auth state changes
 * @returns {function} - Unsubscribe function
 */
export function onAuthStateChange(callback) {
  const subscription = supabase.auth.onAuthStateChange((event, session) => {
    callback(event, session);
  });

  // Return unsubscribe function
  if (subscription && subscription.data && subscription.data.subscription) {
    return subscription.data.subscription.unsubscribe;
  }
  return () => {};
}

/**
 * Reset password - send email
 * @param {string} email - User email
 * @returns {Promise<{data, error}>}
 */
export async function resetPassword(email) {
  const { data, error } = await supabase.auth.resetPasswordForEmail(email, {
    redirectTo: `${window.location.origin}/reset-password`,
  });
  return { data, error };
}

/**
 * Update user password
 * @param {string} newPassword - New password
 * @returns {Promise<{data, error}>}
 */
export async function updateUserPassword(newPassword) {
  const { data, error } = await supabase.auth.updateUser({
    password: newPassword,
  });
  return { data, error };
}

/**
 * ==========================================
 * DATABASE FUNCTIONS
 * ==========================================
 */

/**
 * Fetch health records for a user
 * @param {string} userId - User ID
 * @returns {Promise<{data, error}>}
 */
export async function fetchHealthRecords(userId) {
  const { data, error } = await supabase
    .from('health_records')
    .select('*')
    .eq('user_id', userId)
    .order('created_at', { ascending: false });
  return { data, error };
}

/**
 * Insert a new health record
 * @param {string} userId - User ID
 * @param {object} recordData - Health record data
 * @returns {Promise<{data, error}>}
 */
export async function insertHealthRecord(userId, recordData) {
  const { data, error } = await supabase
    .from('health_records')
    .insert([{ user_id: userId, ...recordData, created_at: new Date() }]);
  return { data, error };
}

/**
 * Fetch user profile
 * @param {string} userId - User ID
 * @returns {Promise<{data, error}>}
 */
export async function fetchUserProfile(userId) {
  const { data, error } = await supabase
    .from('user_profiles')
    .select('*')
    .eq('user_id', userId)
    .single();
  return { data, error };
}

/**
 * Update user profile
 * @param {string} userId - User ID
 * @param {object} profileData - Profile data to update
 * @returns {Promise<{data, error}>}
 */
export async function updateUserProfile(userId, profileData) {
  const { data, error } = await supabase
    .from('user_profiles')
    .update(profileData)
    .eq('user_id', userId);
  return { data, error };
}
