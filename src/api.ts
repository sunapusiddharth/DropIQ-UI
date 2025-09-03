import axios, { AxiosInstance, AxiosResponse, AxiosError } from 'axios';
import { CreateApiKeyRequestDTO, UpdateUserRequestDTO, CreateFileRequestDTO, UpdateFileRequestDTO, MoveFileRequestDTO, CreateShareRequestDTO, UpdateShareRequestDTO, AccessShareRequestDTO, SearchRequestDTO, ProcessFileRequestDTO, UpdateAIPreferencesRequestDTO, CreateSubscriptionRequestDTO, UpdateSubscriptionRequestDTO } from './types/requests';
import { LoginResponseDTO, RefreshTokenResponseDTO, AuthConfigResponseDTO, UserAuthInfoDTO, ApiKeyResponseDTO, UserResponseDTO, UsersResponseDTO, UserStatsResponseDTO, FileResponseDTO, FilesResponseDTO, FileDownloadResponseDTO, FileMetadataResponseDTO, FileOperationResponseDTO, ShareResponseDTO, SharesResponseDTO, ShareAccessResponseDTO, ShareInfoResponseDTO, ShareStatsResponseDTO, SearchResponseDTO, RecommendationsResponseDTO, AICapabilitiesResponseDTO, AIProcessingStatusResponseDTO, SubscriptionResponseDTO, SubscriptionsResponseDTO, SubscriptionInvoiceResponseDTO, SubscriptionStatsResponseDTO, HealthCheckResponseDTO, SystemStatsResponseDTO } from './types/responses';
import { ApiConfig, ApiRequestOptions, ApiError } from './types/utils';

// Base API configuration
const API_CONFIG: ApiConfig = {
  baseURL: process.env.NEXT_PUBLIC_API_URL || 'http://localhost:8080/api',
  timeout: 30000,
  headers: {
    'Content-Type': 'application/json',
  },
  withCredentials: true,
};

// Create axios instance
const api: AxiosInstance = axios.create(API_CONFIG);

// Request interceptor to add auth token
api.interceptors.request.use(
  (config: InternalAxiosRequestConfig) => {
    const token = localStorage.getItem('access_token');
    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }
    return config;
  },
  (error: AxiosError) => {
    return Promise.reject(error);
  }
);

// Response interceptor for error handling
api.interceptors.response.use(
  (response: AxiosResponse) => response,
  (error: AxiosError) => {
    if (error.response?.status === 401) {
      // Token expired or invalid
      localStorage.removeItem('access_token');
      localStorage.removeItem('refresh_token');
      window.location.href = '/auth/login';
    }
    return Promise.reject(error);
  }
);

// Generic API request function
export const apiRequest = async <T>(options: ApiRequestOptions): Promise<T> => {
  try {
    const response: AxiosResponse = await api({
      method: options.method,
      url: options.url,
      data: options.data,
      params: options.params,
      headers: options.headers,
      onUploadProgress: options.onUploadProgress
        ? (progressEvent) => {
          const progress = progressEvent.total
            ? Math.round((progressEvent.loaded * 100) / progressEvent.total)
            : 0;
          options.onUploadProgress!(progress);
        }
        : undefined,
      onDownloadProgress: options.onDownloadProgress
        ? (progressEvent) => {
          const progress = progressEvent.total
            ? Math.round((progressEvent.loaded * 100) / progressEvent.total)
            : 0;
          options.onDownloadProgress!(progress);
        }
        : undefined,
    });

    return response.data;
  } catch (error) {
    const axiosError = error as AxiosError<ApiError>;
    throw {
      code: axiosError.response?.data?.code || 'UNKNOWN_ERROR',
      message: axiosError.response?.data?.message || axiosError.message,
      details: axiosError.response?.data?.details,
      status: axiosError.response?.status || 500,
    };
  }
};

// Helper functions for different HTTP methods
export const apiGet = <T>(url: string, params?: any) =>
  apiRequest<T>({ method: 'GET', url, params });

export const apiPost = <T>(url: string, data?: any) =>
  apiRequest<T>({ method: 'POST', url, data });

export const apiPut = <T>(url: string, data?: any) =>
  apiRequest<T>({ method: 'PUT', url, data });

export const apiPatch = <T>(url: string, data?: any) =>
  apiRequest<T>({ method: 'PATCH', url, data });

export const apiDelete = <T>(url: string) =>
  apiRequest<T>({ method: 'DELETE', url });

// File upload with progress
export const apiUpload = <T>(
  url: string,
  file: File,
  onProgress?: (progress: number) => void
) => {
  const formData = new FormData();
  formData.append('file', file);

  return apiRequest<T>({
    method: 'POST',
    url,
    data: formData,
    headers: {
      'Content-Type': 'multipart/form-data',
    },
    onUploadProgress: onProgress,
  });
};

// Auth API endpoints
// Login with Auth0 callback
loginWithAuth0: (data: { code: string; state?: string }) =>
  apiPost<LoginResponseDTO>('/auth/callback', data)

// Refresh token
refreshToken: (refreshToken: string) =>
  apiPost<RefreshTokenResponseDTO>('/auth/refresh', { refresh_token: refreshToken })

// Logout
logout: (refreshToken: string) =>
  apiPost<void>('/auth/logout', { refresh_token: refreshToken })

// Get auth configuration
getAuthConfig: () =>
  apiGet<AuthConfigResponseDTO>('/auth/config')

// Get user profile
getProfile: () =>
  apiGet<UserAuthInfoDTO>('/auth/profile')

// API Key management
createApiKey: (data: CreateApiKeyRequestDTO) =>
  apiPost<ApiKeyResponseDTO>('/auth/api-keys', data)

getApiKeys: () =>
  apiGet<ApiKeyResponseDTO[]>('/auth/api-keys')

deleteApiKey: (apiKeyId: string) =>
  apiDelete<void>(`/auth/api-keys/${apiKeyId}`)

// Password reset
requestPasswordReset: (email: string) =>
  apiPost<void>('/auth/password-reset/request', { email })

resetPassword: (token: string, newPassword: string) =>
  apiPost<void>('/auth/password-reset/confirm', { token, new_password: newPassword })


setTokens: (accessToken: string, refreshToken: string) => {
  localStorage.setItem('access_token', accessToken);
  localStorage.setItem('refresh_token', refreshToken);
}

getAccessToken: (): string | null => {
  return localStorage.getItem('access_token');
}

getRefreshToken: (): string | null => {
  return localStorage.getItem('refresh_token');
}

clearTokens: () => {
  localStorage.removeItem('access_token');
  localStorage.removeItem('refresh_token');
}

isTokenExpired: (token: string): boolean => {
  try {
    const payload = JSON.parse(atob(token.split('.')[1]));
    return payload.exp * 1000 < Date.now();
  } catch {
    return true;
  }
}


// Get current user
getCurrentUser: () => apiGet<UserResponseDTO>('/users/me')

// Get user by ID
getUser: (userId: string) => apiGet<UserResponseDTO>(`/users/${userId}`)

// Get all users (admin only)
getUsers: (params?: {
  page?: number;
  page_size?: number;
  search?: string;
  is_active?: boolean;
  tier?: string;
}) =>
  apiGet<UsersResponseDTO>('/users', params)

// Update user
updateUser: (userId: string, data: UpdateUserRequestDTO) =>
  apiPut<UserResponseDTO>(`/users/${userId}`, data)

// Delete user (admin only)
deleteUser: (userId: string) =>
  apiDelete<void>(`/users/${userId}`)

// Get user statistics (admin only)
getUserStats: () =>
  apiGet<UserStatsResponseDTO>('/users/stats')

// Get user login history
getLoginHistory: (userId: string, params?: {
  page?: number;
  page_size?: number;
}) =>
  apiGet<any>(`/users/${userId}/login-history`, params)

// Update user storage usage
updateStorageUsage: (userId: string, sizeDelta: number) =>
  apiPut<UserResponseDTO>(`/users/${userId}/storage`, { size_delta: sizeDelta })

// Get user preferences
getPreferences: (userId: string) =>
  apiGet<any>(`/users/${userId}/preferences`)

// Update user preferences
updatePreferences: (userId: string, preferences: any) =>
  apiPut<any>(`/users/${userId}/preferences`, preferences)

// Get file by ID
getFile: (fileId: string) =>
  apiGet<FileResponseDTO>(`/files/${fileId}`)

// Get files in folder
getFiles: (params?: {
  parent_id?: string;
  page?: number;
  page_size?: number;
  search?: string;
  mime_type?: string;
  sort_by?: string;
  sort_order?: 'asc' | 'desc';
}) =>
  apiGet<FilesResponseDTO>('/files', params)

// Create file or folder
createFile: (data: CreateFileRequestDTO) =>
  apiPost<FileResponseDTO>('/files', data)

// Update file
updateFile: (fileId: string, data: UpdateFileRequestDTO) =>
  apiPut<FileResponseDTO>(`/files/${fileId}`, data)

// Delete file
deleteFile: (fileId: string) =>
  apiDelete<void>(`/files/${fileId}`)

// Move files
moveFiles: (data: MoveFileRequestDTO) =>
  apiPost<void>('/files/move', data)

// Upload file with progress
uploadFile: (file: File, data: {
  parent_id?: string;
  encrypt?: boolean;
}, onProgress?: (progress: number) => void) => {
  const formData = new FormData();
  formData.append('file', file);
  if (data.parent_id) formData.append('parent_id', data.parent_id);
  if (data.encrypt) formData.append('encrypt', 'true');

  return apiRequest<FileResponseDTO>({
    method: 'POST',
    url: '/files/upload',
    data: formData,
    headers: {
      'Content-Type': 'multipart/form-data',
    },
    onUploadProgress: onProgress,
  });
}

// Get download URL
getDownloadUrl: (fileId: string, encrypted?: boolean) =>
  apiGet<FileDownloadResponseDTO>(`/files/${fileId}/download`, { encrypted })

// Get file metadata
getFileMetadata: (fileId: string) =>
  apiGet<FileMetadataResponseDTO>(`/files/${fileId}/metadata`)

// Get file content (direct download)
downloadFile: (fileId: string, onProgress?: (progress: number) => void) =>
  apiRequest<Blob>({
    method: 'GET',
    url: `/files/${fileId}/content`,
    responseType: 'blob',
    onDownloadProgress: onProgress,
  })

// Bulk operations
bulkDelete: (fileIds: string[]) =>
  apiPost<void>('/files/bulk/delete', { file_ids: fileIds })

bulkMove: (fileIds: string[], targetFolderId: string) =>
  apiPost<void>('/files/bulk/move', { file_ids: fileIds, target_folder_id: targetFolderId })

// File operations status
getOperationStatus: (operationId: string) =>
  apiGet<FileOperationResponseDTO>(`/files/operations/${operationId}`)

// Get file preview
getFilePreview: (fileId: string) =>
  apiGet<{ preview_url: string; expires_at: string }>(`/files/${fileId}/preview`)

// Get storage usage
getStorageUsage: () =>
  apiGet<{ used: number; limit: number; percentage: number }>('/files/storage/usage')



// Create share
createShare: (data: CreateShareRequestDTO) =>
  apiPost<ShareResponseDTO>('/shares', data)

// Get share by ID
getShare: (shareId: string) =>
  apiGet<ShareResponseDTO>(`/shares/${shareId}`)

// Get user's shares
getShares: (params?: {
  page?: number;
  page_size?: number;
  file_id?: string;
  share_type?: string;
}) =>
  apiGet<SharesResponseDTO>('/shares', params)

// Update share
updateShare: (shareId: string, data: UpdateShareRequestDTO) =>
  apiPut<ShareResponseDTO>(`/shares/${shareId}`, data)

// Delete share
deleteShare: (shareId: string) =>
  apiDelete<void>(`/shares/${shareId}`)

// Access shared file
accessShare: (token: string, data?: AccessShareRequestDTO) =>
  apiPost<ShareAccessResponseDTO>(`/s/${token}/access`, data)

// Get share info (public)
getShareInfo: (token: string) =>
  apiGet<ShareInfoResponseDTO>(`/s/${token}/info`)

// Download shared file
downloadSharedFile: (token: string, password?: string, onProgress?: (progress: number) => void) =>
  apiRequest<Blob>({
    method: 'GET',
    url: `/s/${token}/download`,
    params: password ? { password } : undefined,
    responseType: 'blob',
    onDownloadProgress: onProgress,
  })

// Get share statistics
getShareStats: () =>
  apiGet<ShareStatsResponseDTO>('/shares/stats')

// Get share activities
getShareActivities: (shareId: string, params?: {
  page?: number;
  page_size?: number;
}) =>
  apiGet<any>(`/shares/${shareId}/activities`, params)

// Get share recipients
getShareRecipients: (shareId: string) =>
  apiGet<any>(`/shares/${shareId}/recipients`)

// Generate social share links
generateSocialLinks: (shareId: string, platform: string) =>
  apiGet<{ url: string }>(`/shares/${shareId}/social/${platform}`)

// Send share via email
sendShareEmail: (shareId: string, emails: string[]) =>
  apiPost<void>(`/shares/${shareId}/email`, { emails })

// Search files
searchFiles: (data: SearchRequestDTO) =>
  apiPost<SearchResponseDTO>('/ai/search', data)

// Get file metadata
getFileMetadata: (fileId: string) =>
  apiGet<any>(`/ai/metadata/${fileId}`)

// Get recommendations
getRecommendations: () =>
  apiGet<RecommendationsResponseDTO>('/ai/recommendations')

// Get AI capabilities
getCapabilities: () =>
  apiGet<AICapabilitiesResponseDTO>('/ai/capabilities')

// Process file with AI
processFile: (fileId: string, data?: ProcessFileRequestDTO) =>
  apiPost<AIProcessingStatusResponseDTO>(`/ai/process/${fileId}`, data)

// Get processing status
getProcessingStatus: (fileId: string) =>
  apiGet<AIProcessingStatusResponseDTO>(`/ai/process/${fileId}/status`)

// Get user AI preferences
getPreferences: () =>
  apiGet<any>('/ai/preferences')

// Update user AI preferences
updatePreferences: (data: UpdateAIPreferencesRequestDTO) =>
  apiPut<any>('/ai/preferences', data)

// Get search history
getSearchHistory: (params?: {
  page?: number;
  page_size?: number;
}) =>
  apiGet<any>('/ai/search/history', params)

// Clear search history
clearSearchHistory: () =>
  apiDelete<void>('/ai/search/history')

// Categorize file
categorizeFile: (fileId: string) =>
  apiPost<any>(`/ai/categorize/${fileId}`)

// Extract text from file
extractText: (fileId: string) =>
  apiPost<{ text: string }>(`/ai/extract/${fileId}`)

// Generate tags for file
generateTags: (fileId: string) =>
  apiPost<{ tags: string[] }>(`/ai/tags/${fileId}`)

// Create subscription
createSubscription: (data: CreateSubscriptionRequestDTO) =>
  apiPost<SubscriptionResponseDTO>('/subscriptions', data)

// Get subscription by ID
getSubscription: (subscriptionId: string) =>
  apiGet<SubscriptionResponseDTO>(`/subscriptions/${subscriptionId}`)

// Get user's subscriptions
getSubscriptions: () =>
  apiGet<SubscriptionsResponseDTO>('/subscriptions')
// Update subscription
updateSubscription: (subscriptionId: string, data: UpdateSubscriptionRequestDTO) =>
  apiPut<SubscriptionResponseDTO>(`/subscriptions/${subscriptionId}`, data)

// Cancel subscription
cancelSubscription: (subscriptionId: string) =>
  apiDelete<void>(`/subscriptions/${subscriptionId}`)

// Get subscription invoices
getInvoices: (subscriptionId: string, params?: {
  page?: number;
  page_size?: number;
}) =>
  apiGet<SubscriptionInvoiceResponseDTO[]>(`/subscriptions/${subscriptionId}/invoices`, params)

// Get invoice by ID
getInvoice: (invoiceId: string) =>
  apiGet<SubscriptionInvoiceResponseDTO>(`/invoices/${invoiceId}`)

// Download invoice
downloadInvoice: (invoiceId: string) =>
  apiGet<Blob>(`/invoices/${invoiceId}/download`, { responseType: 'blob' })

// Get subscription statistics
getStats: () =>
  apiGet<SubscriptionStatsResponseDTO>('/subscriptions/stats')

// Get available plans
getPlans: () =>
  apiGet<any[]>('/subscriptions/plans')

// Check upgrade eligibility
checkUpgrade: (targetTier: string) =>
  apiGet<{ eligible: boolean; message?: string }>(`/subscriptions/upgrade/${targetTier}`)

// Get payment methods
getPaymentMethods: () =>
  apiGet<any[]>('/subscriptions/payment-methods')

// Add payment method
addPaymentMethod: (data: any) =>
  apiPost<any>('/subscriptions/payment-methods', data)

// Remove payment method
removePaymentMethod: (paymentMethodId: string) =>
  apiDelete<void>(`/subscriptions/payment-methods/${paymentMethodId}`)

// Health check
healthCheck: () =>
  apiGet<HealthCheckResponseDTO>('/health')

// Get system statistics
getStats: () =>
  apiGet<SystemStatsResponseDTO>('/system/stats')

// Get server status
getStatus: () =>
  apiGet<{ status: string; timestamp: string; version: string }>('/system/status')

// Get feature flags
getFeatures: () =>
  apiGet<{ [key: string]: boolean }>('/system/features')

// Get configuration
getConfig: () =>
  apiGet<any>('/system/config')

// Get logs
getLogs: (params?: {
  level?: string;
  since?: string;
  until?: string;
  page?: number;
  page_size?: number;
}) =>
  apiGet<any[]>('/system/logs', params)

// Get metrics
getMetrics: (params?: {
  metric: string;
  start: string;
  end: string;
  step?: string;
}) =>
  apiGet<any>('/system/metrics', params)