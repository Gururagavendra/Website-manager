import { serve } from 'https://deno.land/std@0.168.0/http/server.ts'
import { createClient } from 'https://esm.sh/@supabase/supabase-js@2'

const corsHeaders = {
  'Access-Control-Allow-Origin': '*',
  'Access-Control-Allow-Headers': 'authorization, x-client-info, apikey, content-type',
}

/**
 * Generate a simple PDF invoice (in production, use a proper PDF library)
 */
function generateInvoicePDF(invoice: any, domain?: any, hosting?: any): string {
  // This is a simplified example. In production, use a library like jsPDF or PDFKit
  const invoiceData = {
    invoice_number: invoice.invoice_number,
    client_name: invoice.client_name,
    client_email: invoice.client_email,
    amount: invoice.amount,
    currency: invoice.currency,
    date: new Date(invoice.created_at).toLocaleDateString(),
    item: domain ? domain.domain_name : (hosting ? hosting.service_name : 'Service'),
  }
  
  // In production, generate actual PDF and upload to Supabase Storage
  // For now, return a placeholder URL
  return `https://placeholder-invoice.com/${invoice.invoice_number}.pdf`
}

/**
 * Send email with invoice (using a service like SendGrid, Mailgun, or Resend)
 */
async function sendInvoiceEmail(
  toEmail: string,
  clientName: string,
  invoiceNumber: string,
  amount: number,
  pdfUrl: string
): Promise<void> {
  // This is a placeholder. In production, use an email service like:
  // - SendGrid
  // - Mailgun
  // - Resend
  // - AWS SES
  
  const emailApiKey = Deno.env.get('EMAIL_API_KEY')
  
  if (!emailApiKey) {
    console.log('Email API key not configured. Skipping email send.')
    return
  }

  // Example using a generic email API
  const response = await fetch('https://api.your-email-service.com/send', {
    method: 'POST',
    headers: {
      'Authorization': `Bearer ${emailApiKey}`,
      'Content-Type': 'application/json',
    },
    body: JSON.stringify({
      to: toEmail,
      subject: `Invoice ${invoiceNumber}`,
      html: `
        <h2>Invoice ${invoiceNumber}</h2>
        <p>Dear ${clientName},</p>
        <p>Please find your invoice for the amount of $${amount} USD.</p>
        <p><a href="${pdfUrl}">Download Invoice PDF</a></p>
        <p>Thank you for your business!</p>
      `,
    }),
  })

  if (!response.ok) {
    throw new Error(`Email service error: ${response.status}`)
  }
}

serve(async (req: Request) => {
  if (req.method === 'OPTIONS') {
    return new Response('ok', { headers: corsHeaders })
  }

  try {
    const { invoiceId } = await req.json()
    
    if (!invoiceId) {
      throw new Error('Invoice ID is required')
    }

    const supabaseUrl = Deno.env.get('SUPABASE_URL')!
    const supabaseKey = Deno.env.get('SUPABASE_SERVICE_ROLE_KEY')!
    
    const supabase = createClient(supabaseUrl, supabaseKey)

    // Get the invoice
    const { data: invoice, error: invoiceError } = await supabase
      .from('invoices')
      .select('*')
      .eq('id', invoiceId)
      .single()

    if (invoiceError || !invoice) {
      throw new Error('Invoice not found')
    }

    // Get associated domain or hosting if applicable
    let domain = null
    let hosting = null

    if (invoice.domain_id) {
      const { data } = await supabase
        .from('domains')
        .select('*')
        .eq('id', invoice.domain_id)
        .single()
      domain = data
    }

    if (invoice.hosting_id) {
      const { data } = await supabase
        .from('hosting_services')
        .select('*')
        .eq('id', invoice.hosting_id)
        .single()
      hosting = data
    }

    // Generate PDF
    const pdfUrl = generateInvoicePDF(invoice, domain, hosting)

    // Update invoice with PDF URL
    await supabase
      .from('invoices')
      .update({ pdf_url: pdfUrl })
      .eq('id', invoiceId)

    // Send email
    await sendInvoiceEmail(
      invoice.client_email,
      invoice.client_name,
      invoice.invoice_number,
      invoice.amount,
      pdfUrl
    )

    return new Response(
      JSON.stringify({ 
        success: true, 
        message: 'Invoice sent successfully',
        pdfUrl 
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
