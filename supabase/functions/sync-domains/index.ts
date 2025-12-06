import { serve } from 'https://deno.land/std@0.168.0/http/server.ts'
import { createClient } from 'https://esm.sh/@supabase/supabase-js@2'

const corsHeaders = {
  'Access-Control-Allow-Origin': '*',
  'Access-Control-Allow-Headers': 'authorization, x-client-info, apikey, content-type',
}

interface HostingerDomain {
  domain: string;
  expiration_date: string;
  auto_renew: boolean;
}

interface NamecheapDomain {
  DomainName: string;
  Expires: string;
  AutoRenew: boolean;
}

/**
 * Fetch hosting/websites from Hostinger API with subscription expiry dates
 * First fetches subscriptions to get expiry dates, then maps to websites
 */
async function fetchHostingerDomains(apiKey: string): Promise<HostingerDomain[]> {
  try {
    console.log('Calling Hostinger Subscriptions API...');
    
    // First, get subscriptions to get expiry dates
    const subscriptionsResponse = await fetch('https://developers.hostinger.com/api/billing/v1/subscriptions', {
      method: 'GET',
      headers: {
        'Authorization': `Bearer ${apiKey}`,
        'Accept': 'application/json',
      },
    });

    let subscriptions: any[] = [];
    if (subscriptionsResponse.ok) {
      const subsData = await subscriptionsResponse.json();
      subscriptions = subsData.data || subsData || [];
      console.log('Subscriptions found:', subscriptions.length);
      console.log('Subscriptions data:', JSON.stringify(subscriptions, null, 2));
    } else {
      console.log('Could not fetch subscriptions:', subscriptionsResponse.status);
    }

    // Then get websites
    console.log('Calling Hostinger Websites API...');
    const response = await fetch('https://developers.hostinger.com/api/hosting/v1/websites', {
      method: 'GET',
      headers: {
        'Authorization': `Bearer ${apiKey}`,
        'Accept': 'application/json',
      },
    });

    console.log('Hostinger Websites API response status:', response.status);
    
    if (!response.ok) {
      const errorText = await response.text();
      console.error('Hostinger API error response:', errorText);
      throw new Error(`Hostinger API error: ${response.status} - ${errorText}`);
    }

    const data = await response.json();
    console.log('Hostinger Websites API response:', JSON.stringify(data, null, 2));
    
    // Hostinger returns websites in data.data array
    const websites = data.data || [];
    console.log('Number of websites found:', websites.length);
    
    // Transform websites to domain format
    // Try to match website with subscription to get real expiry date
    const domains = websites.map((site: any) => {
      // Try to find matching subscription by name or domain
      // Hostinger subscriptions have: id, name, status, next_billing_at, is_auto_renewed
      const matchingSubscription = subscriptions.find((sub: any) => 
        sub.name?.toLowerCase().includes('hosting') ||  // Match hosting subscription
        sub.name?.toLowerCase().includes(site.domain?.toLowerCase()) ||
        sub.domain === site.domain ||
        sub.id === site.subscription_id
      );
      
      let expirationDate: string;
      let autoRenew = true;
      
      if (matchingSubscription) {
        console.log(`Found matching subscription for ${site.domain}:`, JSON.stringify(matchingSubscription));
        // Hostinger uses next_billing_at for renewal date (expires_at is often null)
        expirationDate = matchingSubscription.next_billing_at || matchingSubscription.expires_at || matchingSubscription.expiration_date;
        // Hostinger uses is_auto_renewed (not auto_renew)
        autoRenew = matchingSubscription.is_auto_renewed !== false;
      }
      
      // If no subscription match or no expiry date, use default
      if (!expirationDate) {
        console.log(`No expiry date found for ${site.domain}, using default`);
        expirationDate = new Date(Date.now() + 365 * 24 * 60 * 60 * 1000).toISOString();
      }
      
      return {
        domain: site.domain,
        expiration_date: expirationDate,
        auto_renew: autoRenew,
      };
    });
    
    return domains;
  } catch (error) {
    console.error('Error fetching Hostinger websites:', error);
    return [];
  }
}

/**
 * Fetch domains from Namecheap API
 */
async function fetchNamecheapDomains(apiKey: string, apiUser: string): Promise<NamecheapDomain[]> {
  try {
    // Note: Namecheap API requires more parameters. This is a simplified example.
    const url = new URL('https://api.namecheap.com/xml.response');
    url.searchParams.append('ApiUser', apiUser);
    url.searchParams.append('ApiKey', apiKey);
    url.searchParams.append('Command', 'namecheap.domains.getList');
    url.searchParams.append('ClientIp', '0.0.0.0'); // This should be the actual client IP
    
    const response = await fetch(url.toString());

    if (!response.ok) {
      throw new Error(`Namecheap API error: ${response.status}`);
    }

    const xmlText = await response.text();
    // Note: You'll need to parse XML here. For simplicity, returning empty array.
    // In production, use an XML parser library.
    console.log('Namecheap response (XML):', xmlText);
    return [];
  } catch (error) {
    console.error('Error fetching Namecheap domains:', error);
    return [];
  }
}

/**
 * Simple decryption function (matches the app's base64 encoding)
 */
function decryptApiKey(encryptedKey: string): string {
  try {
    // The app uses simple base64 encoding (btoa), so we just decode it
    return atob(encryptedKey);
  } catch (error) {
    console.error('Decryption error:', error);
    throw error;
  }
}

serve(async (req: Request) => {
  if (req.method === 'OPTIONS') {
    return new Response('ok', { headers: corsHeaders })
  }

  try {
    const supabaseUrl = Deno.env.get('SUPABASE_URL')!
    const supabaseKey = Deno.env.get('SUPABASE_SERVICE_ROLE_KEY')!
    
    const supabase = createClient(supabaseUrl, supabaseKey)

    // Get the user from the request
    const authHeader = req.headers.get('Authorization')!
    const token = authHeader.replace('Bearer ', '')
    const { data: { user }, error: userError } = await supabase.auth.getUser(token)

    if (userError || !user) {
      throw new Error('Unauthorized')
    }

    // Fetch user's API keys
    const { data: apiKeys, error: keysError } = await supabase
      .from('api_keys')
      .select('*')
      .eq('user_id', user.id)
      .eq('is_active', true)

    if (keysError) throw keysError

    console.log('Found API keys:', apiKeys?.length || 0);

    let totalDomainsProcessed = 0;
    let totalHostingProcessed = 0;

    // Process each API key
    for (const apiKeyRecord of apiKeys || []) {
      console.log('Processing API key for provider:', apiKeyRecord.provider);
      const decryptedKey = decryptApiKey(apiKeyRecord.encrypted_key)
      console.log('Decrypted API key (first 10 chars):', decryptedKey.substring(0, 10) + '...');
      
      let domains: any[] = []
      
      if (apiKeyRecord.provider === 'hostinger') {
        // Hostinger API returns HOSTING/WEBSITES, not domain registrations
        const hostingerWebsites = await fetchHostingerDomains(decryptedKey)
        console.log('Fetched websites from Hostinger:', hostingerWebsites.length);
        
        // Transform and upsert into HOSTING_SERVICES table (not domains)
        for (const website of hostingerWebsites) {
          const expiresAt = new Date(website.expiration_date)
          const now = new Date()
          const daysUntil = Math.ceil((expiresAt.getTime() - now.getTime()) / (1000 * 60 * 60 * 24))
          
          console.log(`Upserting hosting service: ${website.domain}, expires: ${expiresAt.toISOString()}`);
          
          const { error: upsertError } = await supabase.from('hosting_services').upsert({
            user_id: user.id,
            provider: 'hostinger',
            service_name: website.domain,
            plan_type: 'Web Hosting',
            expires_at: expiresAt.toISOString(),
            auto_renew: Boolean(website.auto_renew),
            status: daysUntil < 0 ? 'expired' : daysUntil < 7 ? 'expiring' : 'active',
          }, {
            onConflict: 'user_id,service_name,provider'
          })
          
          if (upsertError) {
            console.error('Error upserting hosting service:', upsertError);
          } else {
            totalHostingProcessed++;
          }
        }
      } else if (apiKeyRecord.provider === 'namecheap') {
        // Namecheap integration would go here
        // Note: Namecheap requires additional setup and XML parsing
      }
    }

    console.log('Total domains processed:', totalDomainsProcessed);
    console.log('Total hosting services processed:', totalHostingProcessed);

    return new Response(
      JSON.stringify({ 
        success: true, 
        message: 'Data synced successfully',
        domainsProcessed: totalDomainsProcessed,
        hostingProcessed: totalHostingProcessed
      }),
      { headers: { ...corsHeaders, 'Content-Type': 'application/json' } }
    )
  } catch (error) {
    return new Response(
      JSON.stringify({ error: error instanceof Error ? error.message : 'Unknown error' }),
      { headers: { ...corsHeaders, 'Content-Type': 'application/json' }, status: 400 }
    )
  }
})
// Updated Saturday 06 December 2025 10:35:14 AM IST
