import { supabase } from '../config/supabase';
import { Invoice } from '../types';
import { generateInvoiceNumber } from '../utils/helpers';

/**
 * Create a new invoice
 */
export const createInvoice = async (
  amount: number,
  clientEmail: string,
  clientName: string,
  domainId?: string,
  hostingId?: string
): Promise<Invoice> => {
  try {
    const invoiceNumber = generateInvoiceNumber();
    
    const { data, error } = await supabase
      .from('invoices')
      .insert({
        amount,
        currency: 'USD',
        client_email: clientEmail,
        client_name: clientName,
        invoice_number: invoiceNumber,
        status: 'draft',
        domain_id: domainId,
        hosting_id: hostingId,
      })
      .select()
      .single();

    if (error) throw error;
    return data;
  } catch (error) {
    console.error('Error creating invoice:', error);
    throw error;
  }
};

/**
 * Send invoice via email
 */
export const sendInvoice = async (invoiceId: string): Promise<void> => {
  try {
    const { error } = await supabase.functions.invoke('send-invoice', {
      body: { invoiceId },
    });

    if (error) throw error;

    // Update invoice status
    await supabase
      .from('invoices')
      .update({ status: 'sent', sent_at: new Date().toISOString() })
      .eq('id', invoiceId);
  } catch (error) {
    console.error('Error sending invoice:', error);
    throw error;
  }
};

/**
 * Get all invoices for the current user
 */
export const getInvoices = async (): Promise<Invoice[]> => {
  try {
    const { data, error } = await supabase
      .from('invoices')
      .select('*')
      .order('created_at', { ascending: false });

    if (error) throw error;
    return data || [];
  } catch (error) {
    console.error('Error fetching invoices:', error);
    throw error;
  }
};
