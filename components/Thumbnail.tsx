'use client';

import { useState } from 'react';
import Image from 'next/image';
import { buildCloudinaryUrl, localPathToCloudinaryId, isCloudinaryUrl, type ThumbnailOptions } from '@/lib/cloudinary';
import { getAssetPath } from '@/lib/paths';

export interface ThumbnailProps {
  /** Ścieżka do obrazu (lokalna lub Cloudinary public_id) */
  src: string;
  alt: string;
  /** Predefiniowany preset lub custom options */
  preset?: 'gallery' | 'dogCard' | 'certificate' | 'litter' | 'portrait' | 'custom';
  /** Custom options (używane gdy preset='custom') */
  options?: ThumbnailOptions;
  /** Aspect ratio container (np. '4/3', '1/1', '16/9') */
  aspectRatio?: string;
  /** Border radius (Tailwind class lub custom) */
  radius?: string;
  /** Zastosuj winietkę */
  vignette?: boolean;
  /** Klasa CSS dla winietki */
  vignetteClass?: string;
  /** Zastosuj hover effect */
  hover?: boolean;
  /** onClick handler */
  onClick?: () => void;
  /** Priority loading */
  priority?: boolean;
  /** Sizes attribute dla responsive images */
  sizes?: string;
  /** Dodatkowe klasy CSS */
  className?: string;
  /** Fallback objectPosition jeśli Cloudinary nie wykryje obiektu */
  fallbackPosition?: string;
}

/**
 * Komponent Thumbnail z inteligentnym przycinaniem Cloudinary
 * 
 * Zapewnia:
 * - Spójny aspect ratio
 * - Inteligentne przycinanie (subject-aware)
 * - Automatyczną normalizację kolorów
 * - Spójny layout (radius, overlay)
 */
export default function Thumbnail({
  src,
  alt,
  preset = 'gallery',
  options,
  aspectRatio = '4/3',
  radius = 'rounded-xl',
  vignette = true,
  vignetteClass = 'thumbnail-vignette',
  hover = false,
  onClick,
  priority = false,
  sizes = '(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw',
  className = '',
  fallbackPosition = 'center',
}: ThumbnailProps) {
  const [isLoaded, setIsLoaded] = useState(false);
  const [hasError, setHasError] = useState(false);

  // Określ opcje na podstawie presetu
  let thumbnailOptions: ThumbnailOptions = {};

  switch (preset) {
    case 'gallery':
      thumbnailOptions = {
        width: 640,
        aspectRatio: '4:3',
        gravity: 'auto',
        autoColor: true,
        autoContrast: true,
      };
      break;
    case 'dogCard':
      thumbnailOptions = {
        width: 600,
        height: 600,
        aspectRatio: '1:1',
        gravity: 'auto',
        autoColor: true,
        autoContrast: true,
      };
      aspectRatio = '1/1';
      break;
    case 'certificate':
      thumbnailOptions = {
        width: 480,
        aspectRatio: '3:2',
        gravity: 'center',
        autoColor: true,
        autoContrast: true,
      };
      aspectRatio = '3/2';
      break;
    case 'litter':
      thumbnailOptions = {
        width: 640,
        aspectRatio: '16:9',
        gravity: 'auto',
        autoColor: true,
        autoContrast: true,
      };
      aspectRatio = '16/9';
      break;
    case 'portrait':
      thumbnailOptions = {
        width: 600,
        aspectRatio: '3:4',
        gravity: 'face',
        autoColor: true,
        autoContrast: true,
      };
      aspectRatio = '3/4';
      break;
    case 'custom':
      thumbnailOptions = options || {};
      break;
  }

  // Merge custom options z presetem
  if (options) {
    thumbnailOptions = { ...thumbnailOptions, ...options };
  }

  // Buduj URL obrazu
  let imageUrl: string;
  let imageSrc: string;

  if (isCloudinaryUrl(src)) {
    // Jeśli to już Cloudinary URL, użyj go bezpośrednio
    imageUrl = src;
    imageSrc = src;
  } else {
    // Konwertuj lokalną ścieżkę na Cloudinary public_id
    const cloudinaryId = localPathToCloudinaryId(src);
    imageUrl = buildCloudinaryUrl(cloudinaryId, thumbnailOptions);
    
    // Fallback do lokalnego obrazu jeśli Cloudinary nie jest skonfigurowane
    if (!process.env.NEXT_PUBLIC_CLOUDINARY_CLOUD_NAME) {
      imageSrc = getAssetPath(src);
    } else {
      imageSrc = imageUrl;
    }
  }

  // Object position fallback
  const objectPosition = thumbnailOptions.objectPosition || fallbackPosition;

  return (
    <div
      className={`relative overflow-hidden ${radius} ${className} ${onClick ? 'cursor-pointer' : ''} ${
        hover ? 'transition-transform duration-300 hover:scale-105' : ''
      }`}
      style={{ 
        aspectRatio,
        // Usuń padding wewnętrzny, aby obraz wypełniał całą ramkę
        padding: 0,
        // Wymuszenie wypełnienia
        width: '100%',
        height: '100%',
      }}
      onClick={onClick}
    >
      {/* Placeholder podczas ładowania */}
      {!isLoaded && !hasError && (
        <div className="absolute inset-0 bg-neutral-light-beige animate-pulse" />
      )}

      {/* Obraz - poprawione kadrowanie, wypełnia całą ramkę bez białych przestrzeni */}
      <Image
        src={imageSrc}
        alt={alt}
        fill
        className={`object-cover transition-opacity duration-300 ${
          isLoaded ? 'opacity-100' : 'opacity-0'
        }`}
        style={{ 
          objectPosition: objectPosition || 'center',
          // Wymuszenie wypełnienia całej ramki
          width: '100%',
          height: '100%',
          objectFit: 'cover',
        }}
        priority={priority}
        sizes={sizes}
        onLoad={() => setIsLoaded(true)}
        onError={() => {
          setHasError(true);
          setIsLoaded(true);
        }}
      />

      {/* Winietka */}
      {vignette && (
        <div className={`absolute inset-0 pointer-events-none ${vignetteClass}`} />
      )}

      {/* Error fallback */}
      {hasError && (
        <div className="absolute inset-0 flex items-center justify-center bg-neutral-light-beige">
          <span className="text-neutral-medium-gray text-sm">Błąd ładowania obrazu</span>
        </div>
      )}
    </div>
  );
}
