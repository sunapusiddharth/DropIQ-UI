// =============================================================================
// USER SCHEMA TYPES
// =============================================================================

export interface UserSchema {
  id: string;
  email: string;
  auth0_id: string;
  storage_used: number;
  storage_limit: number;
  tier: string; // SubscriptionTier enum
  ip_address?: string;
  last_login: string;
  is_active: boolean;
  two_factor_enabled: boolean;
  login_attempts: number;
  last_login_attempt?: string;
  created_at: string;
  updated_at: string;
}

export interface LoginHistorySchema {
  id: string;
  user_id: string;
  ip_address: string;
  user_agent: string;
  success: boolean;
  created_at: string;
}

export interface UserAIPreferencesSchema {
  id: string;
  user_id: string;
  preferred_categories: string[];
  preferred_colors: string[];
  preferred_subjects: string[];
  min_quality_score: number;
  created_at: string;
  updated_at: string;
}

// =============================================================================
// FILE SCHEMA TYPES
// =============================================================================

export interface FileSchema {
  id: string;
  user_id: string;
  name: string;
  path: string;
  size: number;
  mime_type: string;
  storage_provider: string;
  storage_id: string;
  encrypted: boolean;
  parent_id?: string;
  is_folder: boolean;
  version: number;
  checksum: string;
  created_at: string;
  updated_at: string;
  deleted_at?: string;
}

export interface FileMetadataSchema {
  id: string;
  file_id: string;
  categories: string[];
  tags: string[];
  dominant_colors: string[];
  objects_detected: string[];
  text_extracted?: string;
  people_count?: number;
  quality_score: number;
  aesthetic_score: number;
  created_at: string;
  updated_at: string;
}

export interface AIProcessingQueueSchema {
  id: string;
  file_id: string;
  status: string;
  priority: number;
  attempts: number;
  error_message?: string;
  processed_at?: string;
  created_at: string;
  updated_at: string;
}

// =============================================================================
// SUBSCRIPTION SCHEMA TYPES
// =============================================================================

export interface SubscriptionSchema {
  id: string;
  user_id: string;
  tier: string; // SubscriptionTier enum
  status: string; // SubscriptionStatus enum
  current_period_start: string;
  current_period_end: string;
  cancel_at_period_end: boolean;
  price: number;
  currency: string;
  payment_gateway_id?: string;
  payment_method: string;
  created_at: string;
  updated_at: string;
}

export interface SubscriptionInvoiceSchema {
  id: string;
  subscription_id: string;
  amount: number;
  currency: string;
  status: string;
  payment_gateway_id?: string;
  created_at: string;
  paid_at?: string;
}

// =============================================================================
// SHARE SCHEMA TYPES
// =============================================================================

export interface ShareSchema {
  id: string;
  file_id: string;
  user_id: string;
  token: string;
  share_type: string; // ShareType enum
  permissions: string; // SharePermissions enum
  expires_at?: string;
  password?: string;
  download_count: number;
  max_downloads?: number;
  created_at: string;
  updated_at: string;
}

export interface ShareRecipientSchema {
  id: string;
  share_id: string;
  email: string;
  accessed_at?: string;
  access_count: number;
  created_at: string;
}

export interface ShareActivitySchema {
  id: string;
  share_id: string;
  action: string;
  user_agent?: string;
  ip_address?: string;
  recipient_email?: string;
  created_at: string;
}

// =============================================================================
// SEARCH & AI SCHEMA TYPES
// =============================================================================

export interface SearchHistorySchema {
  id: string;
  user_id: string;
  query: string;
  filters?: any; // JSONB
  results_count: number;
  created_at: string;
}

// =============================================================================
// PAYMENT SCHEMA TYPES
// =============================================================================

export interface PaymentWebhookLogSchema {
  id: string;
  event_type: string;
  payload: any; // JSONB
  signature?: string;
  processed: boolean;
  error_message?: string;
  created_at: string;
}

// =============================================================================
// API KEY SCHEMA TYPES
// =============================================================================

export interface ApiKeySchema {
  id: string;
  user_id: string;
  name: string;
  key: string;
  last_used?: string;
  expires_at?: string;
  created_at: string;
  updated_at: string;
}