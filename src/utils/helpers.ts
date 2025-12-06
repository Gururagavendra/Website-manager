import { UrgencyLevel } from '../types';

/**
 * Calculate urgency level based on days until expiry
 */
export const getUrgencyLevel = (daysUntilExpiry: number): UrgencyLevel => {
  if (daysUntilExpiry < 7) return 'critical';
  if (daysUntilExpiry < 30) return 'warning';
  return 'normal';
};

/**
 * Get color based on urgency level
 */
export const getUrgencyColor = (urgency: UrgencyLevel): string => {
  switch (urgency) {
    case 'critical':
      return '#DC2626'; // Red - Critical (like GoDaddy)
    case 'warning':
      return '#F59E0B'; // Orange - Warning (like Namecheap)
    case 'normal':
      return '#0EA5E9'; // Sky Blue - Good (like Hostinger/GoDaddy)
  }
};

/**
 * Format date to readable string
 */
export const formatDate = (dateString: string): string => {
  const date = new Date(dateString);
  return date.toLocaleDateString('en-US', { 
    year: 'numeric', 
    month: 'short', 
    day: 'numeric' 
  });
};

/**
 * Calculate days until expiry
 */
export const calculateDaysUntilExpiry = (expiryDate: string): number => {
  const now = new Date();
  const expiry = new Date(expiryDate);
  const diffTime = expiry.getTime() - now.getTime();
  const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));
  return diffDays;
};

/**
 * Generate invoice number
 */
export const generateInvoiceNumber = (): string => {
  const date = new Date();
  const year = date.getFullYear();
  const month = String(date.getMonth() + 1).padStart(2, '0');
  const random = Math.floor(Math.random() * 10000).toString().padStart(4, '0');
  return `INV-${year}${month}-${random}`;
};
