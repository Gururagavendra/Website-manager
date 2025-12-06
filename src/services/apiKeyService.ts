import { supabase } from '../config/supabase';
import { ApiKey, ProviderType } from '../types';
import { encryptApiKey } from '../utils/encryption';

/**
 * Save API key for a provider
 */
export const saveApiKey = async (
  provider: ProviderType,
  apiKey: string
): Promise<ApiKey> => {
  try {
    // Get current user
    const { data: { user } } = await supabase.auth.getUser();
    
    if (!user) {
      throw new Error('You must be logged in to save API keys');
    }
    
    // For now, just base64 encode for simple obfuscation
    const encryptedKey = btoa(apiKey);
    
    // First, deactivate any existing keys for this provider
    const { error: deactivateError } = await supabase
      .from('api_keys')
      .update({ is_active: false })
      .eq('provider', provider)
      .eq('is_active', true);
    
    if (deactivateError) {
      console.warn('Error deactivating old keys:', deactivateError);
    }
    
    // Insert new key with user_id
    const { data, error } = await supabase
      .from('api_keys')
      .insert({
        user_id: user.id,
        provider,
        encrypted_key: encryptedKey,
        is_active: true,
      })
      .select()
      .single();

    if (error) {
      console.error('Supabase error:', error);
      throw error;
    }
    return data;
  } catch (error: any) {
    console.error('Error saving API key:', error);
    throw new Error(error?.message || 'Failed to save API key');
  }
};

/**
 * Get all API keys for the current user
 */
export const getApiKeys = async (): Promise<ApiKey[]> => {
  try {
    const { data, error } = await supabase
      .from('api_keys')
      .select('*')
      .eq('is_active', true);

    if (error) throw error;
    return data || [];
  } catch (error) {
    console.error('Error fetching API keys:', error);
    throw error;
  }
};

/**
 * Delete an API key
 */
export const deleteApiKey = async (keyId: string): Promise<void> => {
  try {
    // Actually delete the record instead of soft-delete
    // The unique constraint (user_id, provider, is_active) causes issues with soft-delete
    const { error } = await supabase
      .from('api_keys')
      .delete()
      .eq('id', keyId);

    if (error) throw error;
  } catch (error) {
    console.error('Error deleting API key:', error);
    throw error;
  }
};
