

// =============================================================================
// AUTHENTICATION REQUESTS
// =============================================================================

import { SubscriptionTier, ShareType, SharePermissions } from "./enum";

export interface LoginRequestDTO {
  email: string;
  password: string;
  remember_me?: boolean;
}

export interface Auth0CallbackRequestDTO {
  code: string;
  state?: string;
}

export interface RefreshTokenRequestDTO {
  refresh_token: string;
}

export interface LogoutRequestDTO {
  refresh_token: string;
}

export interface CreateApiKeyRequestDTO {
  name: string;
  expires_in_days?: number;
}

// =============================================================================
// USER REQUESTS
// =============================================================================

export interface CreateUserRequestDTO {
  email: string;
  auth0_id: string;
}

export interface UpdateUserRequestDTO {
  tier?: SubscriptionTier;
  is_active?: boolean;
  two_factor_enabled?: boolean;
}

// =============================================================================
// FILE REQUESTS
// =============================================================================

export interface CreateFileRequestDTO {
  name: string;
  parent_id?: string;
  is_folder: boolean;
  encrypted: boolean;
}

export interface UpdateFileRequestDTO {
  name?: string;
  parent_id?: string;
}

export interface MoveFileRequestDTO {
  file_ids: string[];
  target_folder_id: string;
}

export interface FileUploadRequestDTO {
  file: File;
  parent_id?: string;
  encrypt: boolean;
  onProgress?: (progress: number) => void;
}

export interface FileDownloadRequestDTO {
  file_id: string;
  encrypted: boolean;
  onProgress?: (progress: number) => void;
}

// =============================================================================
// SUBSCRIPTION REQUESTS
// =============================================================================

export interface CreateSubscriptionRequestDTO {
  tier: SubscriptionTier;
  payment_method: string;
  payment_gateway_id: string;
}

export interface UpdateSubscriptionRequestDTO {
  tier?: SubscriptionTier;
  cancel_at_period_end?: boolean;
}

export interface CancelSubscriptionRequestDTO {
  subscription_id: string;
}

// =============================================================================
// SHARE REQUESTS
// =============================================================================

export interface CreateShareRequestDTO {
  file_id: string;
  share_type: ShareType;
  permissions: SharePermissions;
  expires_at?: string;
  password?: string;
  max_downloads?: number;
  recipients?: string[];
}

export interface AccessShareRequestDTO {
  password?: string;
}

export interface UpdateShareRequestDTO {
  expires_at?: string;
  password?: string;
  max_downloads?: number;
}

// =============================================================================
// AI & SEARCH REQUESTS
// =============================================================================

export interface SearchRequestDTO {
  query: string;
  filters?: {
    categories?: string[];
    tags?: string[];
    colors?: string[];
    min_quality?: number;
    date_range?: [string, string];
    max_size?: number;
    min_size?: number;
    mime_types?: string[];
  };
  page?: number;
  page_size?: number;
  sort_by?: string;
  sort_order?: 'asc' | 'desc';
}

export interface ProcessFileRequestDTO {
  file_id: string;
  priority?: number;
}

export interface UpdateAIPreferencesRequestDTO {
  preferred_categories?: string[];
  preferred_colors?: string[];
  preferred_subjects?: string[];
  min_quality_score?: number;
}

// =============================================================================
// PAYMENT REQUESTS
// =============================================================================

export interface CreatePaymentIntentRequestDTO {
  amount: number;
  currency: string;
  payment_method?: string;
}

export interface ConfirmPaymentRequestDTO {
  payment_intent_id: string;
  payment_method?: string;
}

export interface WebhookRequestDTO {
  event_type: string;
  payload: any;
  signature?: string;
}