

// =============================================================================
// BASE RESPONSE TYPES
// =============================================================================

export interface BaseResponseDTO<T> {
  success: boolean;
  data: T;
  message?: string;
  errors?: string[];
  metadata?: {
    page?: number;
    page_size?: number;
    total_count?: number;
    total_pages?: number;
  };
}

export interface ErrorResponseDTO {
  success: false;
  error: string;
  code: string;
  details?: any;
  timestamp: string;
}

export interface ValidationErrorDTO {
  field: string;
  message: string;
  code: string;
}

// =============================================================================
// AUTHENTICATION RESPONSES
// =============================================================================

export interface LoginResponseDTO {
  token: string;
  refresh_token: string;
  expires_in: number;
  user: UserAuthInfoDTO;
}

export interface RefreshTokenResponseDTO {
  access_token: string;
  refresh_token: string;
  expires_in: number;
}

export interface AuthConfigResponseDTO {
  auth0_domain: string;
  auth0_client_id: string;
  auth0_audience: string;
}

export interface ApiKeyResponseDTO {
  id: string;
  key: string;
  name: string;
  expires_at?: string;
  created_at: string;
}

// =============================================================================
// USER RESPONSES
// =============================================================================

export interface UserResponseDTO extends BaseResponseDTO<UserSchema> {}
export interface UsersResponseDTO extends BaseResponseDTO<UserSchema[]> {}
export interface UserAuthInfoDTO {
  id: string;
  email: string;
  name?: string;
  picture?: string;
  tier: SubscriptionTier;
  storage_used: number;
  storage_limit: number;
}

export interface UserStatsResponseDTO {
  total_users: number;
  active_users: number;
  storage_used: number;
  storage_capacity: number;
  average_files_per_user: number;
}

// =============================================================================
// FILE RESPONSES
// =============================================================================

export interface FileResponseDTO extends BaseResponseDTO<FileSchema> {}
export interface FilesResponseDTO extends BaseResponseDTO<FileSchema[]> {}
export interface FileUploadResponseDTO {
  file_id: string;
  upload_url?: string;
  chunk_size?: number;
  expires_at: string;
}

export interface FileDownloadResponseDTO {
  download_url: string;
  expires_at: string;
  file_name: string;
  file_size: number;
}

export interface FileMetadataResponseDTO extends BaseResponseDTO<FileMetadataSchema> {}

export interface FileOperationResponseDTO {
  id: string;
  file_id: string;
  operation: string;
  status: string;
  progress: number;
  error_message?: string;
}

// =============================================================================
// SUBSCRIPTION RESPONSES
// =============================================================================

export interface SubscriptionResponseDTO extends BaseResponseDTO<SubscriptionSchema> {}
export interface SubscriptionsResponseDTO extends BaseResponseDTO<SubscriptionSchema[]> {}

export interface SubscriptionInvoiceResponseDTO {
  id: string;
  subscription_id: string;
  amount: number;
  currency: string;
  status: string;
  created_at: string;
  paid_at?: string;
}

export interface SubscriptionStatsResponseDTO {
  total_revenue: number;
  active_subscriptions: number;
  monthly_recurring_revenue: number;
  churn_rate: number;
}

// =============================================================================
// SHARE RESPONSES
// =============================================================================

export interface ShareResponseDTO extends BaseResponseDTO<ShareSchema> {}
export interface SharesResponseDTO extends BaseResponseDTO<ShareSchema[]> {}

export interface ShareInfoResponseDTO {
  share: ShareSchema;
  file: FileSchema;
  owner: UserAuthInfoDTO;
}

export interface ShareStatsResponseDTO {
  total_shares: number;
  total_views: number;
  total_downloads: number;
  popular_shares: ShareSchema[];
}

export interface ShareAccessResponseDTO {
  can_access: boolean;
  requires_password: boolean;
  share?: ShareSchema;
  file?: FileSchema;
}

// =============================================================================
// AI & SEARCH RESPONSES
// =============================================================================

export interface SearchResultDTO {
  file_id: string;
  relevance_score: number;
  metadata: FileMetadataSchema;
  file: FileSchema;
}

export interface SearchResponseDTO extends BaseResponseDTO<SearchResultDTO[]> {}

export interface AICapabilitiesResponseDTO {
  image_analysis: boolean;
  text_extraction: boolean;
  object_detection: boolean;
  categorization: boolean;
  search: boolean;
  recommendations: boolean;
}

export interface RecommendationDTO {
  file_id: string;
  relevance_score: number;
  reason: string;
  metadata: FileMetadataSchema;
  file: FileSchema;
}

export interface RecommendationsResponseDTO extends BaseResponseDTO<RecommendationDTO[]> {}

export interface AIProcessingStatusResponseDTO {
  file_id: string;
  status: string;
  progress: number;
  estimated_completion?: string;
  error_message?: string;
}

// =============================================================================
// PAYMENT RESPONSES
// =============================================================================

export interface PaymentIntentResponseDTO {
  id: string;
  amount: number;
  currency: string;
  status: string;
  client_secret?: string;
  created_at: string;
}

export interface RazorpayOrderResponseDTO {
  id: string;
  amount: number;
  currency: string;
  receipt: string;
  status: string;
  created_at: string;
}

// =============================================================================
// SYSTEM RESPONSES
// =============================================================================

export interface HealthCheckResponseDTO {
  status: string;
  timestamp: string;
  version: string;
  database: {
    status: string;
    latency_ms: number;
  };
  storage: {
    status: string;
    provider: string;
  };
  services: {
    auth: boolean;
    payment: boolean;
    ai: boolean;
  };
}

export interface SystemStatsResponseDTO {
  total_users: number;
  total_files: number;
  total_storage_used: number;
  active_subscriptions: number;
  daily_uploads: number;
  daily_downloads: number;
  average_response_time: number;
}


import { FileMetadata, SearchResult, Recommendation } from './ai';
import { User, Subscription } from './core';
import { SubscriptionTier } from './enum';
import { UserSchema, FileSchema, FileMetadataSchema, SubscriptionSchema, ShareSchema } from './schemas';
import { Share } from './shares';
import { PaginatedResponse } from './utils';

// Generic response types
export interface ApiResponse<T> {
  success: boolean;
  data: T;
  message?: string;
  errors?: string[];
}

export interface ErrorResponse {
  success: false;
  error: string;
  code: string;
  details?: any;
}

export interface ValidationError {
  field: string;
  message: string;
  code: string;
}

export interface PaginationParams {
  page?: number;
  page_size?: number;
  sort_by?: string;
  sort_order?: 'asc' | 'desc';
}

// Specific response types
export interface UserResponse extends ApiResponse<User> {}
export interface UsersResponse extends ApiResponse<User[]> {}
export interface PaginatedUsersResponse extends ApiResponse<PaginatedResponse<User>> {}

export interface FileResponse extends ApiResponse<File> {}
export interface FilesResponse extends ApiResponse<File[]> {}
export interface PaginatedFilesResponse extends ApiResponse<PaginatedResponse<File>> {}

export interface SubscriptionResponse extends ApiResponse<Subscription> {}
export interface SubscriptionsResponse extends ApiResponse<Subscription[]> {}

export interface ShareResponse extends ApiResponse<Share> {}
export interface SharesResponse extends ApiResponse<Share[]> {}

export interface MetadataResponse extends ApiResponse<FileMetadata> {}
export interface SearchResponse extends ApiResponse<SearchResult[]> {}
export interface RecommendationsResponse extends ApiResponse<Recommendation[]> {}

// Upload/Download responses
export interface UploadProgress {
  file_id: string;
  bytes_uploaded: number;
  bytes_total: number;
  percentage: number;
  speed: number; // bytes per second
  estimated_time_remaining?: number; // seconds
}

export interface DownloadProgress {
  file_id: string;
  bytes_downloaded: number;
  bytes_total: number;
  percentage: number;
  speed: number; // bytes per second
  estimated_time_remaining?: number; // seconds
}