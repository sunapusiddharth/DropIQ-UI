import { 
  UserSchema, 
  FileSchema, 
  SubscriptionSchema,
  ShareSchema 
} from './schemas';

// =============================================================================
// TYPE UTILITIES
// =============================================================================

export type Optional<T, K extends keyof T> = Omit<T, K> & Partial<Pick<T, K>>;
export type Required<T, K extends keyof T> = Omit<T, K> & Required<Pick<T, K>>;
export type Nullable<T> = T | null;
export type Maybe<T> = T | undefined;

// =============================================================================
// PAGINATION TYPES
// =============================================================================

export interface PaginationParams {
  page?: number;
  page_size?: number;
  sort_by?: string;
  sort_order?: 'asc' | 'desc';
}

export interface PaginatedResponse<T> {
  data: T[];
  total_count: number;
  current_page: number;
  total_pages: number;
  has_next: boolean;
  has_prev: boolean;
}

// =============================================================================
// FILTER TYPES
// =============================================================================

export interface FileFilter {
  categories?: string[];
  mime_types?: string[];
  size_min?: number;
  size_max?: number;
  created_after?: string;
  created_before?: string;
  tags?: string[];
  encrypted?: boolean;
}

export interface UserFilter {
  is_active?: boolean;
  tier?: string;
  created_after?: string;
  created_before?: string;
}

export interface SubscriptionFilter {
  status?: string;
  tier?: string;
  created_after?: string;
  created_before?: string;
}

// =============================================================================
// SORTING TYPES
// =============================================================================

export interface SortOption {
  field: string;
  direction: 'asc' | 'desc';
  label: string;
}

export const FILE_SORT_OPTIONS: SortOption[] = [
  { field: 'name', direction: 'asc', label: 'Name A-Z' },
  { field: 'name', direction: 'desc', label: 'Name Z-A' },
  { field: 'size', direction: 'desc', label: 'Largest First' },
  { field: 'size', direction: 'asc', label: 'Smallest First' },
  { field: 'created_at', direction: 'desc', label: 'Newest First' },
  { field: 'created_at', direction: 'asc', label: 'Oldest First' },
];

export const USER_SORT_OPTIONS: SortOption[] = [
  { field: 'email', direction: 'asc', label: 'Email A-Z' },
  { field: 'email', direction: 'desc', label: 'Email Z-A' },
  { field: 'created_at', direction: 'desc', label: 'Newest First' },
  { field: 'created_at', direction: 'asc', label: 'Oldest First' },
];

// =============================================================================
// FORM TYPES
// =============================================================================

export interface FormState<T> {
  data: T;
  errors: Partial<Record<keyof T, string>>;
  isSubmitting: boolean;
  isDirty: boolean;
  isValid: boolean;
}

export interface FieldValidation {
  required?: boolean;
  minLength?: number;
  maxLength?: number;
  pattern?: RegExp;
  custom?: (value: any) => string | null;
}

// =============================================================================
// EVENT TYPES
// =============================================================================

export interface AppEvent<T = any> {
  type: string;
  payload: T;
  timestamp: string;
}

export interface FileUploadEvent {
  file_id: string;
  progress: number;
  total: number;
  uploaded: number;
}

export interface FileDownloadEvent {
  file_id: string;
  progress: number;
  total: number;
  downloaded: number;
}

export interface StorageUpdateEvent {
  user_id: string;
  storage_used: number;
  storage_limit: number;
}

// =============================================================================
// API CONFIG TYPES
// =============================================================================

export interface ApiConfig {
  baseURL: string;
  timeout: number;
  headers: Record<string, string>;
  withCredentials: boolean;
}

export interface ApiError {
  code: string;
  message: string;
  details?: any;
  status: number;
}

export interface ApiRequestOptions {
  method: 'GET' | 'POST' | 'PUT' | 'DELETE' | 'PATCH';
  url: string;
  data?: any;
  params?: any;
  headers?: Record<string, string>;
  onUploadProgress?: (progress: number) => void;
  onDownloadProgress?: (progress: number) => void;
}