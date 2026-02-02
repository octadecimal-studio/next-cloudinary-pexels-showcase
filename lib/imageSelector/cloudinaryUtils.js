/**
 * Cloudinary URL Generator with Color Adjustments
 * 
 * Generates Cloudinary transformation URLs with color filters based on dominant colors
 * to match target color palette.
 * 
 * Usage:
 * import { generateCloudinaryUrl } from '@/lib/imageSelector/cloudinaryUtils';
 * 
 * const adjustedUrl = generateCloudinaryUrl(
 *   'https://images.pexels.com/photos/...',
 *   {
 *     dominant_colors: ['#CBA78D', '#A48566', '#E5D7C8'],
 *     target_palette: ['#8B6F47', '#D4AF37', '#F5F1E8']
 *   }
 * );
 */

/**
 * Converts HEX color to RGB
 */
function hexToRgb(hex) {
  const result = /^#?([a-f\d]{2})([a-f\d]{2})([a-f\d]{2})$/i.exec(hex);
  return result ? {
    r: parseInt(result[1], 16),
    g: parseInt(result[2], 16),
    b: parseInt(result[3], 16),
  } : null;
}

/**
 * Converts RGB to HSL
 */
function rgbToHsl(r, g, b) {
  r /= 255;
  g /= 255;
  b /= 255;

  const max = Math.max(r, g, b);
  const min = Math.min(r, g, b);
  let h, s, l = (max + min) / 2;

  if (max === min) {
    h = s = 0; // achromatic
  } else {
    const d = max - min;
    s = l > 0.5 ? d / (2 - max - min) : d / (max + min);
    switch (max) {
      case r: h = ((g - b) / d + (g < b ? 6 : 0)) / 6; break;
      case g: h = ((b - r) / d + 2) / 6; break;
      case b: h = ((r - g) / d + 4) / 6; break;
    }
  }

  return {
    h: Math.round(h * 360),
    s: Math.round(s * 100),
    l: Math.round(l * 100),
  };
}

/**
 * Calculates average color from array of HEX colors
 */
function getAverageColor(colors) {
  if (!colors || colors.length === 0) {
    return { r: 128, g: 128, b: 128 }; // Default gray
  }

  let totalR = 0, totalG = 0, totalB = 0;
  let validColors = 0;

  colors.forEach(color => {
    const rgb = hexToRgb(color);
    if (rgb) {
      totalR += rgb.r;
      totalG += rgb.g;
      totalB += rgb.b;
      validColors++;
    }
  });

  if (validColors === 0) {
    return { r: 128, g: 128, b: 128 };
  }

  return {
    r: Math.round(totalR / validColors),
    g: Math.round(totalG / validColors),
    b: Math.round(totalB / validColors),
  };
}

/**
 * Calculates color distance between two RGB colors
 */
function colorDistance(rgb1, rgb2) {
  const dr = rgb1.r - rgb2.r;
  const dg = rgb1.g - rgb2.g;
  const db = rgb1.b - rgb2.b;
  return Math.sqrt(dr * dr + dg * dg + db * db);
}

/**
 * Calculates adjustments needed to match target color palette
 * @param {Array<string>} dominantColors - Current dominant colors (HEX)
 * @param {Array<string>} targetPalette - Target color palette (HEX)
 * @returns {Object} Adjustment values for Cloudinary
 */
function calculateColorAdjustments(dominantColors, targetPalette) {
  if (!dominantColors || dominantColors.length === 0) {
    return {
      saturation: 0,
      contrast: 0,
      brightness: 0,
      hue: 0,
      vibrance: 0,
      sepia: 0,
    };
  }

  const currentAvg = getAverageColor(dominantColors);
  const targetAvg = getAverageColor(targetPalette || ['#CBA78D', '#A48566', '#E5D7C8']);

  const currentHsl = rgbToHsl(currentAvg.r, currentAvg.g, currentAvg.b);
  const targetHsl = rgbToHsl(targetAvg.r, targetAvg.g, targetAvg.b);

  // Calculate adjustments
  const hueDiff = targetHsl.h - currentHsl.h;
  const saturationDiff = targetHsl.s - currentHsl.s;
  const lightnessDiff = targetHsl.l - currentHsl.l;

  // Normalize adjustments for Cloudinary
  // Cloudinary uses: e_hue:0-359, e_saturation:-100-100, e_brightness:-100-100
  return {
    saturation: Math.round(Math.max(-100, Math.min(100, saturationDiff))),
    contrast: Math.round(Math.max(-100, Math.min(100, lightnessDiff * 0.5))), // Contrast adjustment
    brightness: Math.round(Math.max(-100, Math.min(100, lightnessDiff))),
    hue: Math.round(Math.max(-180, Math.min(180, hueDiff))), // Hue shift
    vibrance: Math.round(Math.max(-100, Math.min(100, saturationDiff * 0.7))), // Vibrance (subtle saturation)
    sepia: Math.round(Math.max(0, Math.min(100, Math.abs(hueDiff) * 0.3))), // Sepia for warm tones
  };
}

/**
 * Checks if URL is already a Cloudinary URL
 */
function isCloudinaryUrl(url) {
  return url.includes('res.cloudinary.com') || url.includes('cloudinary.com');
}

/**
 * Checks if URL is external (not from same domain)
 */
function isExternalUrl(url) {
  try {
    const urlObj = new URL(url);
    // If it's not a data URL and not relative, it's external
    return !url.startsWith('/') && !url.startsWith('data:') && 
           (urlObj.hostname !== 'localhost' && urlObj.hostname !== '127.0.0.1');
  } catch {
    return false;
  }
}

/**
 * Generates Cloudinary URL with color adjustments
 * 
 * @param {string} url - Base image URL (can be external like Pexels/Unsplash)
 * @param {Object} adjustments - Adjustment options
 * @param {Array<string>} adjustments.dominant_colors - Current dominant colors (HEX array)
 * @param {Array<string>} adjustments.target_palette - Target color palette (HEX array, optional)
 * @param {Object} adjustments.custom - Custom Cloudinary transformations (optional)
 * @param {number} adjustments.width - Output width (optional)
 * @param {number} adjustments.height - Output height (optional)
 * @param {string} adjustments.aspectRatio - Aspect ratio like '16:9' (optional)
 * @param {string|number} adjustments.quality - Quality: 'auto' or 1-100 (optional)
 * @param {string} adjustments.format - Format: 'auto', 'jpg', 'webp', 'avif' (optional)
 * @returns {string} Cloudinary transformation URL
 */
export function generateCloudinaryUrl(url, adjustments = {}) {
  if (!url || typeof url !== 'string') {
    throw new Error('URL is required and must be a string');
  }

  const {
    dominant_colors = [],
    target_palette = ['#CBA78D', '#A48566', '#E5D7C8'], // Default warm palette
    custom = {},
    width,
    height,
    aspectRatio,
    quality = 'auto',
    format = 'auto',
  } = adjustments;

  const cloudName = process.env.NEXT_PUBLIC_CLOUDINARY_CLOUD_NAME;

  // If Cloudinary is not configured, return original URL with warning
  if (!cloudName) {
    console.warn('NEXT_PUBLIC_CLOUDINARY_CLOUD_NAME not set. Returning original URL.');
    return url;
  }

  // Calculate color adjustments
  const colorAdjustments = calculateColorAdjustments(dominant_colors, target_palette);

  // Build transformation array
  const transformations = [];

  // Format and quality
  if (format !== 'auto') {
    transformations.push(`f_${format}`);
  } else {
    transformations.push('f_auto');
  }

  if (quality === 'auto') {
    transformations.push('q_auto');
  } else {
    // Convert number to string if needed
    const qualityValue = typeof quality === 'number' ? quality.toString() : quality;
    transformations.push(`q_${qualityValue}`);
  }

  // Dimensions
  if (width && height) {
    transformations.push(`w_${width},h_${height}`);
  } else if (width) {
    transformations.push(`w_${width}`);
  } else if (height) {
    transformations.push(`h_${height}`);
  }

  // Aspect ratio
  if (aspectRatio) {
    transformations.push(`ar_${aspectRatio},c_fill`);
  }

  // Color adjustments (only apply if there are dominant colors)
  if (dominant_colors.length > 0) {
    // Saturation adjustment
    if (colorAdjustments.saturation !== 0) {
      const satValue = Math.max(-100, Math.min(100, colorAdjustments.saturation));
      transformations.push(`e_saturation:${satValue}`);
    }

    // Vibrance (subtle saturation boost)
    if (colorAdjustments.vibrance !== 0 && Math.abs(colorAdjustments.vibrance) > 5) {
      const vibValue = Math.max(-100, Math.min(100, colorAdjustments.vibrance));
      transformations.push(`e_vibrance:${vibValue}`);
    }

    // Brightness adjustment
    if (colorAdjustments.brightness !== 0) {
      const brightValue = Math.max(-100, Math.min(100, colorAdjustments.brightness));
      transformations.push(`e_brightness:${brightValue}`);
    }

    // Contrast adjustment
    if (colorAdjustments.contrast !== 0 && Math.abs(colorAdjustments.contrast) > 3) {
      const contrastValue = Math.max(-100, Math.min(100, colorAdjustments.contrast));
      transformations.push(`e_contrast:${contrastValue}`);
    }

    // Hue shift (for color temperature matching)
    if (Math.abs(colorAdjustments.hue) > 5) {
      const hueValue = Math.max(-180, Math.min(180, colorAdjustments.hue));
      transformations.push(`e_hue:${hueValue}`);
    }

    // Sepia for warm tones (subtle)
    if (colorAdjustments.sepia > 5) {
      transformations.push(`e_sepia:${Math.min(50, colorAdjustments.sepia)}`);
    }
  }

  // Custom transformations (override defaults)
  if (custom.saturation !== undefined) {
    transformations.push(`e_saturation:${custom.saturation}`);
  }
  if (custom.contrast !== undefined) {
    transformations.push(`e_contrast:${custom.contrast}`);
  }
  if (custom.brightness !== undefined) {
    transformations.push(`e_brightness:${custom.brightness}`);
  }
  if (custom.hue !== undefined) {
    transformations.push(`e_hue:${custom.hue}`);
  }
  if (custom.vibrance !== undefined) {
    transformations.push(`e_vibrance:${custom.vibrance}`);
  }
  if (custom.sepia !== undefined) {
    transformations.push(`e_sepia:${custom.sepia}`);
  }

  // Additional custom effects
  if (custom.effects && Array.isArray(custom.effects)) {
    custom.effects.forEach(effect => {
      transformations.push(`e_${effect}`);
    });
  }

  const transformationString = transformations.join(',');

  // Handle different URL types
  if (isCloudinaryUrl(url)) {
    // Already a Cloudinary URL - prepend transformations
    const urlParts = url.split('/upload/');
    if (urlParts.length === 2) {
      return `${urlParts[0]}/upload/${transformationString}/${urlParts[1]}`;
    }
    return url; // Return as-is if structure is unexpected
  }

  if (isExternalUrl(url)) {
    // External URL (Pexels, Unsplash, etc.) - use fetch URL
    // Format: https://res.cloudinary.com/{cloud_name}/image/fetch/{transformations}/{url}
    const encodedUrl = encodeURIComponent(url);
    return `https://res.cloudinary.com/${cloudName}/image/fetch/${transformationString}/${encodedUrl}`;
  }

  // Local/relative URL - treat as Cloudinary public_id
  const cleanPublicId = url.startsWith('/') ? url.slice(1) : url;
  return `https://res.cloudinary.com/${cloudName}/image/upload/${transformationString}/${cleanPublicId}`;
}

/**
 * Generates multiple Cloudinary URLs for an array of images
 * 
 * @param {Array<{url: string, dominant_colors?: string[]}>} images - Array of image objects
 * @param {Object} adjustments - Same as generateCloudinaryUrl adjustments
 * @returns {Array<{originalUrl: string, cloudinaryUrl: string, adjustments: Object}>}
 */
export function generateCloudinaryUrls(images, adjustments = {}) {
  if (!Array.isArray(images)) {
    throw new Error('Images must be an array');
  }

  return images.map(image => {
    const imageAdjustments = {
      ...adjustments,
      dominant_colors: image.dominant_colors || adjustments.dominant_colors || [],
    };

    return {
      originalUrl: image.url,
      cloudinaryUrl: generateCloudinaryUrl(image.url, imageAdjustments),
      adjustments: imageAdjustments,
    };
  });
}

/**
 * Preset adjustments for common use cases
 */
export const adjustmentPresets = {
  /** Warm, vintage look matching dog breeding site palette */
  warmVintage: {
    target_palette: ['#8B6F47', '#D4AF37', '#F5F1E8', '#CBA78D'],
    custom: {
      saturation: 10,
      vibrance: 15,
      contrast: 8,
      brightness: -3,
      sepia: 8,
    },
  },

  /** Natural, slightly enhanced */
  natural: {
    target_palette: ['#CBA78D', '#A48566', '#E5D7C8'],
    custom: {
      saturation: 5,
      vibrance: 10,
      contrast: 5,
    },
  },

  /** High contrast, vibrant */
  vibrant: {
    custom: {
      saturation: 20,
      vibrance: 25,
      contrast: 15,
      brightness: 5,
    },
  },

  /** Soft, muted tones */
  soft: {
    custom: {
      saturation: -10,
      vibrance: -5,
      contrast: -5,
      brightness: 5,
    },
  },
};
