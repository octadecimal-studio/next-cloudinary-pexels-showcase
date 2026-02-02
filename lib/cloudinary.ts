/**
 * Cloudinary URL Builder Utility
 * 
 * Tworzy zoptymalizowane URL-e obrazów z Cloudinary z inteligentnym przycinaniem
 * i normalizacją kolorów dla spójnego wyglądu miniatur.
 */

export interface ThumbnailOptions {
  /** Szerokość w pikselach */
  width?: number;
  /** Wysokość w pikselach */
  height?: number;
  /** Aspect ratio (np. '4:3', '1:1', '16:9') */
  aspectRatio?: string;
  /** Typ przycinania: 'auto' (smart), 'face' (portrety), 'subject' (główny obiekt) */
  gravity?: 'auto' | 'face' | 'subject' | 'center';
  /** Jakość (auto lub 1-100) */
  quality?: 'auto' | number;
  /** Format (auto lub jpg, webp, avif) */
  format?: 'auto' | 'jpg' | 'webp' | 'avif';
  /** DPR (device pixel ratio) - auto dla retina */
  dpr?: 'auto' | number;
  /** Zastosuj automatyczną normalizację kolorów */
  autoColor?: boolean;
  /** Zastosuj automatyczną normalizację kontrastu */
  autoContrast?: boolean;
  /** Dodatkowe efekty (np. 'vibrance:20') */
  effects?: string[];
  /** Override objectPosition dla Next.js Image (fallback) */
  objectPosition?: string;
}

/**
 * Buduje URL obrazu Cloudinary z transformacjami
 */
export function buildCloudinaryUrl(
  publicId: string,
  options: ThumbnailOptions = {}
): string {
  const {
    width = 640,
    height = 480,
    aspectRatio,
    gravity = 'auto',
    quality = 'auto',
    format = 'auto',
    dpr = 'auto',
    autoColor = true,
    autoContrast = true,
    effects = [],
  } = options;

  const cloudName = process.env.NEXT_PUBLIC_CLOUDINARY_CLOUD_NAME;
  
  if (!cloudName) {
    console.warn('NEXT_PUBLIC_CLOUDINARY_CLOUD_NAME nie jest ustawione. Używam fallback URL.');
    // Fallback - zwróć oryginalny publicId jeśli Cloudinary nie jest skonfigurowane
    return publicId;
  }

  // Buduj transformacje
  const transformations: string[] = [];

  // Format i jakość
  transformations.push(`f_${format}`);
  if (quality === 'auto') {
    transformations.push('q_auto');
  } else {
    transformations.push(`q_${quality}`);
  }

  // DPR dla retina
  if (dpr === 'auto') {
    transformations.push('dpr_auto');
  } else {
    transformations.push(`dpr_${dpr}`);
  }

  // Aspect ratio i cropping
  if (aspectRatio) {
    const [w, h] = aspectRatio.split(':').map(Number);
    const calculatedHeight = Math.round((width * h) / w);
    transformations.push(`c_fill,ar_${aspectRatio},w_${width},h_${calculatedHeight}`);
  } else {
    transformations.push(`c_fill,w_${width},h_${height}`);
  }

  // Gravity (inteligentne przycinanie)
  if (gravity === 'auto') {
    transformations.push('g_auto');
  } else if (gravity === 'subject') {
    transformations.push('g_auto:subject');
  } else if (gravity === 'face') {
    transformations.push('g_face');
  } else {
    transformations.push(`g_${gravity}`);
  }

  // Automatyczna normalizacja kolorów
  if (autoColor) {
    transformations.push('e_auto_color');
  }

  // Automatyczna normalizacja kontrastu
  if (autoContrast) {
    transformations.push('e_auto_contrast');
  }

  // Dodatkowe efekty
  effects.forEach(effect => {
    transformations.push(`e_${effect}`);
  });

  const transformationString = transformations.join(',');

  // Buduj URL
  // Format: https://res.cloudinary.com/{cloud_name}/image/upload/{transformations}/{public_id}
  const baseUrl = `https://res.cloudinary.com/${cloudName}/image/upload`;
  
  // Jeśli publicId już zawiera pełny URL, użyj go bezpośrednio
  if (publicId.startsWith('http://') || publicId.startsWith('https://')) {
    return publicId;
  }

  // Usuń leading slash z publicId jeśli istnieje
  const cleanPublicId = publicId.startsWith('/') ? publicId.slice(1) : publicId;

  return `${baseUrl}/${transformationString}/${cleanPublicId}`;
}

/**
 * Predefiniowane presety dla różnych typów miniatur
 */
export const thumbnailPresets = {
  /** Standardowa miniatura galerii (4:3) */
  gallery: (publicId: string, width = 640) => buildCloudinaryUrl(publicId, {
    width,
    aspectRatio: '4:3',
    gravity: 'auto',
    autoColor: true,
    autoContrast: true,
  }),

  /** Miniatura karty psa (kwadratowa) */
  dogCard: (publicId: string, size = 600) => buildCloudinaryUrl(publicId, {
    width: size,
    height: size,
    aspectRatio: '1:1',
    gravity: 'auto',
    autoColor: true,
    autoContrast: true,
  }),

  /** Miniatura certyfikatu (3:2) */
  certificate: (publicId: string, width = 480) => buildCloudinaryUrl(publicId, {
    width,
    aspectRatio: '3:2',
    gravity: 'center',
    autoColor: true,
    autoContrast: true,
  }),

  /** Miniatura miotu (16:9) */
  litter: (publicId: string, width = 640) => buildCloudinaryUrl(publicId, {
    width,
    aspectRatio: '16:9',
    gravity: 'auto',
    autoColor: true,
    autoContrast: true,
  }),

  /** Portret (dla zdjęć z twarzami) */
  portrait: (publicId: string, width = 600) => buildCloudinaryUrl(publicId, {
    width,
    aspectRatio: '3:4',
    gravity: 'face',
    autoColor: true,
    autoContrast: true,
  }),
};

/**
 * Konwertuje lokalną ścieżkę obrazu na Cloudinary public_id
 * 
 * Przykład: '/img/dogs/lusia.jpg' -> 'hodowla-psow-rasowych/img/dogs/lusia'
 */
export function localPathToCloudinaryId(localPath: string, basePath = 'hodowla-psow-rasowych'): string {
  // Usuń leading slash
  let cleanPath = localPath.startsWith('/') ? localPath.slice(1) : localPath;
  
  // Usuń rozszerzenie pliku
  cleanPath = cleanPath.replace(/\.(jpg|jpeg|png|webp|avif)$/i, '');
  
  // Dodaj basePath jeśli nie jest już w ścieżce
  if (!cleanPath.startsWith(basePath)) {
    cleanPath = `${basePath}/${cleanPath}`;
  }
  
  return cleanPath;
}

/**
 * Sprawdza czy URL jest już Cloudinary URL
 */
export function isCloudinaryUrl(url: string): boolean {
  return url.includes('res.cloudinary.com') || url.includes('cloudinary.com');
}
