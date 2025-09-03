import { SharePermissions, SubscriptionTier } from "./enum";


// Form data types for UI components
export interface LoginForm {
  email: string;
  password: string;
  rememberMe: boolean;
}

export interface RegisterForm {
  email: string;
  password: string;
  confirmPassword: string;
  acceptTerms: boolean;
}

export interface FileUploadForm {
  files: FileList;
  parentId?: string;
  encrypt: boolean;
  tags?: string[];
}

export interface FolderCreateForm {
  name: string;
  parentId?: string;
}

export interface ShareCreateForm {
  permissions: SharePermissions;
  expiresAt?: Date;
  password?: string;
  maxDownloads?: number;
  recipients?: string[];
}

export interface SearchForm {
  query: string;
  filters: {
    categories?: string[];
    tags?: string[];
    colors?: string[];
    minQuality?: number;
    dateRange?: [Date, Date];
    fileTypes?: string[];
  };
}

export interface SubscriptionForm {
  tier: SubscriptionTier;
  paymentMethod: string;
  billingAddress: {
    line1: string;
    line2?: string;
    city: string;
    state: string;
    postalCode: string;
    country: string;
  };
}

export interface UserProfileForm {
  name?: string;
  avatar?: File;
  notifications: {
    email: boolean;
    push: boolean;
    storageAlerts: boolean;
    securityAlerts: boolean;
  };
}

export interface ApiKeyForm {
  name: string;
  expiresInDays?: number;
}

// Filter types for UI
export interface FileFilter {
  categories?: string[];
  types?: string[];
  size?: {
    min?: number;
    max?: number;
  };
  date?: {
    from?: Date;
    to?: Date;
  };
  tags?: string[];
}

export interface SortOption {
  field: string;
  direction: 'asc' | 'desc';
  label: string;
}