import { serve } from 'https://deno.land/std@0.168.0/http/server.ts'
import { createClient } from 'https://esm.sh/@supabase/supabase-js@2'

const corsHeaders = {
  'Access-Control-Allow-Origin': '*',
  'Access-Control-Allow-Headers': 'authorization, x-client-info, apikey, content-type',
}

/**
 * Send push notification using FCM
 */
async function sendPushNotification(
  fcmToken: string,
  title: string,
  body: string
): Promise<void> {
  const fcmServerKey = Deno.env.get('FCM_SERVER_KEY')!
  
  const response = await fetch('https://fcm.googleapis.com/fcm/send', {
    method: 'POST',
    headers: {
      'Authorization': `key=${fcmServerKey}`,
      'Content-Type': 'application/json',
    },
    body: JSON.stringify({
      to: fcmToken,
      notification: {
        title,
        body,
        sound: 'default',
      },
      priority: 'high',
    }),
  })

  if (!response.ok) {
    throw new Error(`FCM error: ${response.status}`)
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

    // Get all domains expiring in 7 or 3 days
    const { data: domains, error: domainsError } = await supabase
      .from('domains')
      .select('*')
      .in('days_until_expiry', [7, 3])

    if (domainsError) throw domainsError

    // Get all hosting services expiring in 7 or 3 days
    const { data: hosting, error: hostingError } = await supabase
      .from('hosting_services')
      .select('*')
      .in('days_until_expiry', [7, 3])

    if (hostingError) throw hostingError

    const notificationsSent = []

    // Process domain notifications
    for (const domain of domains || []) {
      // Check if we've already sent this notification
      const { data: existingLog } = await supabase
        .from('notification_logs')
        .select('*')
        .eq('domain_id', domain.id)
        .eq('notification_type', `${domain.days_until_expiry}_days`)
        .single()

      if (!existingLog) {
        // Get user's FCM token (you'd store this in a user_settings table)
        // For now, we'll just log the notification
        
        const notificationType = domain.days_until_expiry === 7 ? '7_days' : '3_days'
        const title = `Domain Expiring Soon!`
        const body = `${domain.domain_name} expires in ${domain.days_until_expiry} days`

        // Log the notification
        await supabase.from('notification_logs').insert({
          user_id: domain.user_id,
          domain_id: domain.id,
          notification_type: notificationType,
          status: 'sent',
        })

        notificationsSent.push({
          type: 'domain',
          name: domain.domain_name,
          days: domain.days_until_expiry,
        })

        // If you have FCM tokens stored, send the push notification here
        // await sendPushNotification(userFcmToken, title, body)
      }
    }

    // Process hosting notifications
    for (const service of hosting || []) {
      const { data: existingLog } = await supabase
        .from('notification_logs')
        .select('*')
        .eq('hosting_id', service.id)
        .eq('notification_type', `${service.days_until_expiry}_days`)
        .single()

      if (!existingLog) {
        const notificationType = service.days_until_expiry === 7 ? '7_days' : '3_days'
        const title = `Hosting Expiring Soon!`
        const body = `${service.service_name} expires in ${service.days_until_expiry} days`

        await supabase.from('notification_logs').insert({
          user_id: service.user_id,
          hosting_id: service.id,
          notification_type: notificationType,
          status: 'sent',
        })

        notificationsSent.push({
          type: 'hosting',
          name: service.service_name,
          days: service.days_until_expiry,
        })
      }
    }

    return new Response(
      JSON.stringify({ 
        success: true, 
        notificationsSent: notificationsSent.length,
        details: notificationsSent 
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
