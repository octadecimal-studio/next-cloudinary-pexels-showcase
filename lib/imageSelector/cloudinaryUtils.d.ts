/**
 * TypeScript definitions for cloudinaryUtils.js
 */

export interface CloudinaryAdjustments {
  dominant_colors?: string[];
  target_palette?: string[];
  custom?: {
    saturation?: number;
    contrast?: number;
    brightness?: number;
    hue?: number;
    vibrance?: number;
    sepia?: number;
    effects?: string[];
  };
  width?: number;
  height?: number;
  aspectRatio?: string;
  quality?: 'auto' | number | string;
  format?: 'auto' | 'jpg' | 'webp' | 'avif';
}

export function generateCloudinaryUrl(
  url: string,
  adjustments?: CloudinaryAdjustments
): string;

export function generateCloudinaryUrls(
  images: Array<{ url: string; dominant_colors?: string[] }>,
  adjustments?: CloudinaryAdjustments
): Array<{
  originalUrl: string;
  cloudinaryUrl: string;
  adjustments: CloudinaryAdjustments;
}>;

export const adjustmentPresets: {
  warmVintage: CloudinaryAdjustments;
  natural: CloudinaryAdjustments;
  vibrant: CloudinaryAdjustments;
  soft: CloudinaryAdjustments;
};
