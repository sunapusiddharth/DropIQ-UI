// =============================================================================
// SUBSCRIPTION ENUMS
// =============================================================================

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

// =============================================================================
// SHARE ENUMS
// =============================================================================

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

// =============================================================================
// FILE ENUMS
// =============================================================================

export enum FileCategory {
    IMAGE = 'image',
    VIDEO = 'video',
    AUDIO = 'audio',
    DOCUMENT = 'document',
    ARCHIVE = 'archive',
    CODE = 'code',
    OTHER = 'other'
}

export enum FileStatus {
    PENDING = 'pending',
    PROCESSING = 'processing',
    COMPLETED = 'completed',
    FAILED = 'failed',
    DELETED = 'deleted'
}

export enum StorageProvider {
    LOCAL = 'local',
    TERABOX = 'terabox',
    AWS_S3 = 'aws_s3',
    GOOGLE_DRIVE = 'google_drive'
}

// =============================================================================
// AI PROCESSING ENUMS
// =============================================================================

export enum AIProcessingStatus {
    PENDING = 'pending',
    PROCESSING = 'processing',
    COMPLETED = 'completed',
    FAILED = 'failed'
}

export enum AIProcessingPriority {
    LOW = 0,
    NORMAL = 5,
    HIGH = 10
}

// =============================================================================
// PAYMENT ENUMS
// =============================================================================

export enum PaymentMethod {
    CARD = 'card',
    UPI = 'upi',
    NETBANKING = 'netbanking',
    WALLET = 'wallet'
}

export enum PaymentStatus {
    PENDING = 'pending',
    PROCESSING = 'processing',
    COMPLETED = 'completed',
    FAILED = 'failed',
    REFUNDED = 'refunded'
}

// =============================================================================
// ERROR CODES
// =============================================================================

export enum ErrorCode {

    SERVER_ERROR = 'SERVER_ERROR',
    PAYMENT_ERROR = 'PAYMENT_ERROR',
    SUBSCRIPTION_REQUIRED = 'SUBSCRIPTION_REQUIRED',
    // Validation errors
    VALIDATION_ERROR = 'VALIDATION_ERROR',
    INVALID_EMAIL = 'INVALID_EMAIL',
    INVALID_PASSWORD = 'INVALID_PASSWORD',

    // Authentication errors
    UNAUTHORIZED = 'UNAUTHORIZED',
    FORBIDDEN = 'FORBIDDEN',
    INVALID_TOKEN = 'INVALID_TOKEN',
    EXPIRED_TOKEN = 'EXPIRED_TOKEN',

    // Resource errors
    NOT_FOUND = 'NOT_FOUND',
    ALREADY_EXISTS = 'ALREADY_EXISTS',
    CONFLICT = 'CONFLICT',

    // Storage errors
    STORAGE_LIMIT_EXCEEDED = 'STORAGE_LIMIT_EXCEEDED',
    FILE_TOO_LARGE = 'FILE_TOO_LARGE',
    INVALID_FILE_TYPE = 'INVALID_FILE_TYPE',

    // Payment errors
    PAYMENT_FAILED = 'PAYMENT_FAILED',
    INSUFFICIENT_FUNDS = 'INSUFFICIENT_FUNDS',
    PAYMENT_METHOD_REQUIRED = 'PAYMENT_METHOD_REQUIRED',

    // Rate limiting
    RATE_LIMITED = 'RATE_LIMITED',

    // System errors
    INTERNAL_ERROR = 'INTERNAL_ERROR',
    SERVICE_UNAVAILABLE = 'SERVICE_UNAVAILABLE',
    DATABASE_ERROR = 'DATABASE_ERROR',
    NETWORK_ERROR = 'NETWORK_ERROR'
}

// =============================================================================
// MIME TYPE CONSTANTS
// =============================================================================

export const MIME_TYPES = {
    IMAGE: [
        'image/jpeg', 'image/png', 'image/gif', 'image/webp', 'image/svg+xml', 'image/bmp'
    ],
    VIDEO: [
        'video/mp4', 'video/webm', 'video/x-msvideo', 'video/quicktime', 'video/x-matroska'
    ],
    AUDIO: [
        'audio/mpeg', 'audio/wav', 'audio/ogg', 'audio/flac', 'audio/aac'
    ],
    DOCUMENT: [
        'application/pdf',
        'application/msword',
        'application/vnd.openxmlformats-officedocument.wordprocessingml.document',
        'application/vnd.ms-excel',
        'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet',
        'application/vnd.ms-powerpoint',
        'application/vnd.openxmlformats-officedocument.presentationml.presentation',
        'text/plain'
    ],
    ARCHIVE: [
        'application/zip', 'application/x-rar-compressed', 'application/x-tar', 'application/gzip'
    ]
} as const;

// =============================================================================
// STORAGE CONSTANTS
// =============================================================================

export const STORAGE_LIMITS = {
    [SubscriptionTier.FREE]: 10 * 1024 * 1024 * 1024, // 10GB
    [SubscriptionTier.BASIC]: 100 * 1024 * 1024 * 1024, // 100GB
    [SubscriptionTier.PREMIUM]: 1024 * 1024 * 1024 * 1024, // 1TB
    [SubscriptionTier.ENTERPRISE]: 5 * 1024 * 1024 * 1024 * 1024, // 5TB
} as const;

export const FILE_SIZE_LIMITS = {
    [SubscriptionTier.FREE]: 100 * 1024 * 1024, // 100MB
    [SubscriptionTier.BASIC]: 2 * 1024 * 1024 * 1024, // 2GB
    [SubscriptionTier.PREMIUM]: 10 * 1024 * 1024 * 1024, // 10GB
    [SubscriptionTier.ENTERPRISE]: 50 * 1024 * 1024 * 1024, // 50GB
} as const;




export enum ImageFormat {
    JPEG = 'image/jpeg',
    PNG = 'image/png',
    GIF = 'image/gif',
    WEBP = 'image/webp',
    SVG = 'image/svg+xml',
    BMP = 'image/bmp'
}

export enum VideoFormat {
    MP4 = 'video/mp4',
    WEBM = 'video/webm',
    AVI = 'video/x-msvideo',
    MOV = 'video/quicktime',
    MKV = 'video/x-matroska'
}

export enum AudioFormat {
    MP3 = 'audio/mpeg',
    WAV = 'audio/wav',
    OGG = 'audio/ogg',
    FLAC = 'audio/flac',
    AAC = 'audio/aac'
}

export enum DocumentFormat {
    PDF = 'application/pdf',
    DOC = 'application/msword',
    DOCX = 'application/vnd.openxmlformats-officedocument.wordprocessingml.document',
    XLS = 'application/vnd.ms-excel',
    XLSX = 'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet',
    PPT = 'application/vnd.ms-powerpoint',
    PPTX = 'application/vnd.openxmlformats-officedocument.presentationml.presentation',
    TXT = 'text/plain'
}


// Operation status
export enum OperationStatus {
    PENDING = 'pending',
    PROCESSING = 'processing',
    COMPLETED = 'completed',
    FAILED = 'failed',
    CANCELLED = 'cancelled'
}


// Event types for real-time updates
export enum AppEvent {
    FILE_UPLOAD_PROGRESS = 'file_upload_progress',
    FILE_DOWNLOAD_PROGRESS = 'file_download_progress',
    FILE_ADDED = 'file_added',
    FILE_DELETED = 'file_deleted',
    FILE_UPDATED = 'file_updated',
    SHARE_CREATED = 'share_created',
    SHARE_ACCESSED = 'share_accessed',
    SUBSCRIPTION_UPDATED = 'subscription_updated',
    STORAGE_USAGE_UPDATED = 'storage_usage_updated'
}