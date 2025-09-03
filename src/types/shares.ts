import { BaseEntity, UserAuthInfo } from "./core";

export enum ShareType {
  LINK = 'link',
  EMAIL = 'email',
  SOCIAL = 'social'
}

export enum SharePermissions {
  VIEW = 'view',
  DOWNLOAD = 'download',
  EDIT = 'edit'
}

export enum SocialPlatform {
  WHATSAPP = 'WhatsApp',
  FACEBOOK = 'Facebook',
  TWITTER = 'Twitter',
  LINKEDIN = 'LinkedIn',
  TELEGRAM = 'Telegram',
  REDDIT = 'Reddit'
}

export interface Share extends BaseEntity {
  file_id: string;
  user_id: string;
  token: string;
  share_type: ShareType;
  permissions: SharePermissions;
  expires_at?: string;
  password?: string;
  download_count: number;
  max_downloads?: number;
}

export interface CreateShareRequest {
  file_id: string;
  share_type: ShareType;
  permissions: SharePermissions;
  expires_at?: string;
  password?: string;
  max_downloads?: number;
  recipients?: string[]; // For email shares
}

export interface ShareRecipient extends BaseEntity {
  share_id: string;
  email: string;
  accessed_at?: string;
  access_count: number;
}

export interface ShareActivity extends BaseEntity {
  share_id: string;
  action: string;
  user_agent?: string;
  ip_address?: string;
  recipient_email?: string;
}

export interface ShareResponse {
  share_url: string;
  share_id: string;
  expires_at?: string;
}

export interface ShareStats {
  total_shares: number;
  total_views: number;
  total_downloads: number;
  popular_shares: Share[];
}

export interface AccessShareRequest {
  password?: string;
}

export interface ShareInfo {
  share: Share;
  file: File;
  owner: UserAuthInfo;
}