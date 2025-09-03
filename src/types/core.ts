// Base types
export interface BaseEntity {
  id: string;
  created_at: string;
  updated_at: string;
}

export interface PaginatedResponse<T> {
  data: T[];
  total_count: number;
  current_page: number;
  total_pages: number;
  has_next: boolean;
  has_prev: boolean;
}

// User related types
export interface User extends BaseEntity {
  email: string;
  auth0_id: string;
  storage_used: number;
  storage_limit: number;
  tier: SubscriptionTier;
  ip_address?: string;
  last_login: string;
  is_active: boolean;
  two_factor_enabled: boolean;
  login_attempts: number;
  last_login_attempt?: string;
}

export interface UserAuthInfo {
  id: string;
  email: string;
  name?: string;
  picture?: string;
  tier: SubscriptionTier;
  storage_used: number;
  storage_limit: number;
}

export interface UserStats {
  total_users: number;
  active_users: number;
  storage_used: number;
  storage_capacity: number;
  average_files_per_user: number;
}

// Subscription types
export enum SubscriptionTier {
  FREE = 'Free',
  BASIC = 'Basic',
  PREMIUM = 'Premium',
  ENTERPRISE = 'Enterprise'
}

export enum SubscriptionStatus {
  ACTIVE = 'Active',
  INACTIVE = 'Inactive',
  CANCELLED = 'Cancelled',
  EXPIRED = 'Expired',
  PENDING = 'Pending'
}

export interface Subscription extends BaseEntity {
  user_id: string;
  tier: SubscriptionTier;
  status: SubscriptionStatus;
  current_period_start: string;
  current_period_end: string;
  cancel_at_period_end: boolean;
  price: number;
  currency: string;
  payment_gateway_id?: string;
  payment_method: string;
}

export interface SubscriptionInvoice extends BaseEntity {
  subscription_id: string;
  amount: number;
  currency: string;
  status: string;
  payment_gateway_id?: string;
  paid_at?: string;
}

export interface SubscriptionStats {
  total_revenue: number;
  active_subscriptions: number;
  monthly_recurring_revenue: number;
  churn_rate: number;
}