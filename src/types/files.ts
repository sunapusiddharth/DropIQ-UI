import { BaseEntity, PaginatedResponse } from "./core";

export interface File extends BaseEntity {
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
  deleted_at?: string;
}

export interface CreateFileRequest {
  name: string;
  parent_id?: string;
  is_folder: boolean;
  encrypted: boolean;
}

export interface UpdateFileRequest {
  name?: string;
  parent_id?: string;
}

export interface MoveFileRequest {
  file_ids: string[];
  target_folder_id: string;
}

export interface FileUploadResponse {
  file_id: string;
  upload_url?: string;
  chunk_size?: number;
  expires_at: string;
}

export interface FileDownloadResponse {
  download_url: string;
  expires_at: string;
  file_name: string;
  file_size: number;
}

export interface FileListResponse extends PaginatedResponse<File> {}

// File operations
export interface FileOperation {
  id: string;
  file_id: string;
  user_id: string;
  operation: 'upload' | 'download' | 'delete' | 'move' | 'copy';
  status: 'pending' | 'processing' | 'completed' | 'failed';
  progress: number;
  error_message?: string;
  created_at: string;
  updated_at: string;
}

// File preview types
export interface FilePreview {
  file_id: string;
  thumbnail_url?: string;
  preview_url?: string;
  can_preview: boolean;
  preview_type: 'image' | 'video' | 'audio' | 'document' | 'text' | 'other';
}

// Bulk operations
export interface BulkOperationRequest {
  file_ids: string[];
}

export interface BulkOperationResponse {
  success_count: number;
  failed_count: number;
  errors: Array<{
    file_id: string;
    error: string;
  }>;
}