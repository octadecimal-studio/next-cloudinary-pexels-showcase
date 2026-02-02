'use client';

import { useEffect, useRef, useState } from 'react';
import Image from 'next/image';
import { PixelsImage } from 'react-pixels';

interface PixelsFilteredImageProps {
  src: string;
  alt: string;
  filter?: string | string[];
  onHoverFilter?: string | string[];
  className?: string;
  fill?: boolean;
  width?: number;
  height?: number;
  priority?: boolean;
  quality?: number;
  sizes?: string;
  vignette?: boolean;
  vignetteClass?: string;
}

export default function PixelsFilteredImage({
  src,
  alt,
  filter,
  onHoverFilter,
  className = '',
  fill = false,
  width,
  height,
  priority = false,
  quality,
  sizes,
  vignette = false,
  vignetteClass = '',
}: PixelsFilteredImageProps) {
  const [hovered, setHovered] = useState(false);
  const [isLoaded, setIsLoaded] = useState(false);
  const currentFilter = hovered && onHoverFilter ? onHoverFilter : filter;

  // Jeśli nie ma filtra, użyj zwykłego Next.js Image
  if (!filter) {
    if (fill) {
      return (
        <div className={`relative ${className}`}>
          <Image
            src={src}
            alt={alt}
            fill
            priority={priority}
            quality={quality}
            sizes={sizes}
            className={className}
            onLoad={() => setIsLoaded(true)}
          />
          {vignette && (
            <div className={`absolute inset-0 pointer-events-none ${vignetteClass || 'teaser-vignette'}`} />
          )}
        </div>
      );
    }
    return (
      <div className={`relative ${className}`}>
        <Image
          src={src}
          alt={alt}
          width={width}
          height={height}
          priority={priority}
          quality={quality}
          className={className}
          onLoad={() => setIsLoaded(true)}
        />
        {vignette && (
          <div className={`absolute inset-0 pointer-events-none ${vignetteClass || 'teaser-vignette'}`} />
        )}
      </div>
    );
  }

  // Użyj PixelsImage z filtrem
  const containerRef = useRef<HTMLDivElement>(null);
  
  useEffect(() => {
    // Ręczne wykrywanie załadowania obrazu przez sprawdzenie canvas w kontenerze
    if (containerRef.current) {
      const checkLoaded = () => {
        const canvas = containerRef.current?.querySelector('canvas');
        if (canvas && canvas.width > 0 && canvas.height > 0) {
          // Sprawdź czy canvas ma dane (nie jest pusty)
          try {
            const ctx = canvas.getContext('2d', { willReadFrequently: true });
            if (ctx) {
              const imageData = ctx.getImageData(0, 0, Math.min(canvas.width, 10), Math.min(canvas.height, 10));
              const hasData = imageData.data.some(pixel => pixel !== 0);
              if (hasData && !isLoaded) {
                setIsLoaded(true);
              }
            }
          } catch (e) {
            // CORS error lub inny błąd - ustaw jako załadowany po czasie
          }
        }
      };
      
      // Sprawdź od razu i po krótkim czasie
      checkLoaded();
      const interval = setInterval(checkLoaded, 200);
      const timeout = setTimeout(() => {
        clearInterval(interval);
        // Jeśli po 2 sekundach nie załadował się, ustaw jako załadowany (fallback)
        if (!isLoaded) {
          setIsLoaded(true);
        }
      }, 2000);
      
      return () => {
        clearInterval(interval);
        clearTimeout(timeout);
      };
    }
  }, [isLoaded, src]);
  
  if (fill) {
    return (
      <div 
        ref={containerRef}
        className={`relative ${className}`} 
        style={{ width: '100%', height: '100%' }}
        onMouseEnter={() => setHovered(true)}
        onMouseLeave={() => setHovered(false)}
      >
        {!isLoaded && (
          <div className="absolute inset-0 bg-neutral-light-beige animate-pulse" />
        )}
        <PixelsImage
          src={src}
          filter={currentFilter}
          style={{ 
            width: '100%', 
            height: '100%', 
            objectFit: 'cover',
            opacity: isLoaded ? 1 : 0,
            transition: 'opacity 0.3s ease',
          }}
          onLoad={() => setIsLoaded(true)}
        />
        {vignette && (
          <div className={`absolute inset-0 pointer-events-none ${vignetteClass || 'teaser-vignette'}`} />
        )}
      </div>
    );
  }

  return (
    <div 
      className={`relative ${className}`}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
    >
      {!isLoaded && (
        <div className="absolute inset-0 bg-neutral-light-beige animate-pulse rounded-lg" />
      )}
      <PixelsImage
        src={src}
        filter={currentFilter}
        width={width}
        height={height}
        style={{
          opacity: isLoaded ? 1 : 0,
          transition: 'opacity 0.3s ease',
        }}
        onLoad={() => setIsLoaded(true)}
      />
      {/* Alt text for accessibility */}
      <span className="sr-only">{alt}</span>
      {vignette && (
        <div className={`absolute inset-0 pointer-events-none ${vignetteClass || 'teaser-vignette'}`} />
      )}
    </div>
  );
}
