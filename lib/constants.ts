// Application constants
export const APP_CONFIG = {
  name: "CarHub",
  description: "Browse and list quality vehicles",
  maxImageSize: 5 * 1024 * 1024, // 5MB
  allowedImageTypes: ["image/jpeg", "image/jpg", "image/png", "image/webp", "image/gif"],
  presignedUrlExpiry: 300, // 5 minutes
} as const

// Database constants
export const DB_CONFIG = {
  name: "car-listings",
  collections: {
    cars: "cars",
  },
} as const

// S3 constants
export const S3_CONFIG = {
  uploadPath: "cars/",
  maxFileSize: APP_CONFIG.maxImageSize,
} as const
