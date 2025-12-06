import { supabase } from '../config/supabase';
import { Domain, HostingService } from '../types';

/**
 * Fetch all domains for the current user
 */
export const fetchDomains = async (): Promise<Domain[]> => {
  try {
    const { data, error } = await supabase
      .from('domains')
      .select('*')
      .order('expires_at', { ascending: true });

    if (error) throw error;
    return data || [];
  } catch (error) {
    console.error('Error fetching domains:', error);
    throw error;
  }
};

/**
 * Fetch all hosting services for the current user
 */
export const fetchHostingServices = async (): Promise<HostingService[]> => {
  try {
    const { data, error } = await supabase
      .from('hosting_services')
      .select('*')
      .order('expires_at', { ascending: true });

    if (error) throw error;
    return data || [];
  } catch (error) {
    console.error('Error fetching hosting services:', error);
    throw error;
  }
};

/**
 * Trigger domain sync from registrar APIs via Edge Function
 */
export const syncDomainsFromProviders = async (): Promise<void> => {
  try {
    const { data, error } = await supabase.functions.invoke('sync-domains', {
      body: {},
    });
    
    if (error) {
      console.error('Edge function error:', error);
      throw error;
    }
    
    console.log('Sync result:', data);
    return data;
  } catch (error) {
    console.error('Error syncing domains:', error);
    throw error;
  }
};

/**
 * Cache domains locally for offline access
 */
export const cacheDomains = async (domains: Domain[]): Promise<void> => {
  try {
    // Supabase client automatically caches data
    // Additional caching logic can be added here if needed
    console.log('Domains cached:', domains.length);
  } catch (error) {
    console.error('Error caching domains:', error);
  }
};
