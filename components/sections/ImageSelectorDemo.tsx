/**
 * Demo Section: Image Selector
 * 
 * Przykładowa sekcja pokazująca działanie selektora zdjęć
 * Można dodać do strony jako sekcję testową lub admin panel
 * 
 * Usage:
 * import ImageSelectorDemo from '@/components/sections/ImageSelectorDemo';
 * <ImageSelectorDemo />
 */

'use client';

import DogImageSelector from '@/components/DogImageSelector';
import { getAssetPath } from '@/lib/paths';

export default function ImageSelectorDemo() {
  // Użyj obrazu HERO jako referencji
  const targetImageUrl = getAssetPath('/img/hero-bg.webp');

  return (
    <section className="py-16 md:py-24 bg-neutral-cream">
      <div className="container mx-auto px-4">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold text-primary-dark-brown mb-4">
            Selekcja Zdjęć Psów
          </h2>
          <p className="text-lg text-neutral-medium-gray max-w-2xl mx-auto">
            System automatycznie analizuje kolorystykę i znajduje najlepiej pasujące zdjęcia
            z biblioteki Pexels, dopasowane do stylu wizualnego strony.
          </p>
        </div>

        <DogImageSelector targetUrl={targetImageUrl} />
      </div>
    </section>
  );
}
