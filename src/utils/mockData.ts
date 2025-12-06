// Mock data for development/testing without Supabase
import { Domain, HostingService, Invoice } from '../types';

export const MOCK_DOMAINS: Domain[] = [
  {
    id: '1',
    user_id: 'mock-user',
    provider: 'hostinger',
    domain_name: 'example.com',
    expires_at: new Date(Date.now() + 5 * 24 * 60 * 60 * 1000).toISOString(), // 5 days
    days_until_expiry: 5,
    status: 'expiring',
    auto_renew: false,
    created_at: new Date().toISOString(),
    updated_at: new Date().toISOString(),
  },
  {
    id: '2',
    user_id: 'mock-user',
    provider: 'namecheap',
    domain_name: 'mysite.org',
    expires_at: new Date(Date.now() + 15 * 24 * 60 * 60 * 1000).toISOString(), // 15 days
    days_until_expiry: 15,
    status: 'expiring',
    auto_renew: true,
    created_at: new Date().toISOString(),
    updated_at: new Date().toISOString(),
  },
  {
    id: '3',
    user_id: 'mock-user',
    provider: 'hostinger',
    domain_name: 'awesome-project.io',
    expires_at: new Date(Date.now() + 45 * 24 * 60 * 60 * 1000).toISOString(), // 45 days
    days_until_expiry: 45,
    status: 'active',
    auto_renew: true,
    created_at: new Date().toISOString(),
    updated_at: new Date().toISOString(),
  },
];

export const MOCK_HOSTING: HostingService[] = [
  {
    id: '1',
    user_id: 'mock-user',
    provider: 'hostinger',
    service_name: 'Premium Hosting',
    plan_type: 'Business',
    expires_at: new Date(Date.now() + 3 * 24 * 60 * 60 * 1000).toISOString(), // 3 days
    days_until_expiry: 3,
    status: 'expiring',
    auto_renew: false,
    created_at: new Date().toISOString(),
    updated_at: new Date().toISOString(),
  },
  {
    id: '2',
    user_id: 'mock-user',
    provider: 'namecheap',
    service_name: 'VPS Hosting',
    plan_type: 'VPS-1',
    expires_at: new Date(Date.now() + 60 * 24 * 60 * 60 * 1000).toISOString(), // 60 days
    days_until_expiry: 60,
    status: 'active',
    auto_renew: true,
    created_at: new Date().toISOString(),
    updated_at: new Date().toISOString(),
  },
];

export const USE_MOCK_DATA = !process.env.EXPO_PUBLIC_SUPABASE_URL;
