export type ProviderType = 'hostinger' | 'namecheap';

export type UrgencyLevel = 'critical' | 'warning' | 'normal';

export interface Domain {
  id: string;
  user_id: string;
  provider: ProviderType;
  domain_name: string;
  expires_at: string;
  days_until_expiry: number;
  status: 'active' | 'expiring' | 'expired';
  auto_renew: boolean;
  created_at: string;
  updated_at: string;
}

export interface HostingService {
  id: string;
  user_id: string;
  provider: ProviderType;
  service_name: string;
  plan_type: string;
  expires_at: string;
  days_until_expiry: number;
  status: 'active' | 'expiring' | 'expired';
  auto_renew: boolean;
  created_at: string;
  updated_at: string;
}

export interface ApiKey {
  id: string;
  user_id: string;
  provider: ProviderType;
  encrypted_key: string;
  created_at: string;
  updated_at: string;
  is_active: boolean;
}

export interface Invoice {
  id: string;
  user_id: string;
  domain_id?: string;
  hosting_id?: string;
  amount: number;
  currency: string;
  client_email: string;
  client_name: string;
  invoice_number: string;
  status: 'draft' | 'sent' | 'paid';
  pdf_url?: string;
  created_at: string;
  sent_at?: string;
}

export interface User {
  id: string;
  email: string;
  created_at: string;
}
