import { BaseEntity } from "./core";

export interface FileMetadata extends BaseEntity {
  file_id: string;
  categories: string[];
  tags: string[];
  dominant_colors: string[];
  objects_detected: string[];
  text_extracted?: string;
  people_count?: number;
  quality_score: number;
  aesthetic_score: number;
}

export interface SearchQuery {
  text: string;
  filters?: SearchFilters;
}

export interface SearchFilters {
  categories?: string[];
  tags?: string[];
  colors?: string[];
  min_quality?: number;
  date_range?: [string, string]; // [start_date, end_date]
  max_size?: number;
  min_size?: number;
  mime_types?: string[];
}

export interface SearchResult {
  file_id: string;
  relevance_score: number;
  metadata: FileMetadata;
  file: File; // Enhanced with file info
}

export interface AICapabilities {
  image_analysis: boolean;
  text_extraction: boolean;
  object_detection: boolean;
  categorization: boolean;
  search: boolean;
  recommendations: boolean;
}

export interface AIProcessingStatus {
  file_id: string;
  status: 'pending' | 'processing' | 'completed' | 'failed';
  progress: number;
  estimated_completion?: string;
  error_message?: string;
}

export interface Recommendation {
  file_id: string;
  relevance_score: number;
  reason: string;
  metadata: FileMetadata;
}

export interface UserAIPreferences extends BaseEntity {
  user_id: string;
  preferred_categories: string[];
  preferred_colors: string[];
  preferred_subjects: string[];
  min_quality_score: number;
}

export interface SearchHistory extends BaseEntity {
  user_id: string;
  query: string;
  filters?: any; // JSONB
  results_count: number;
}