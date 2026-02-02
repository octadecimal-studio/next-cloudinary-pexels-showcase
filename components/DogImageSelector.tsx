/**
 * Example React Component: Dog Image Selector
 * 
 * Displays top 10 matching dog images with their dominant colors
 * 
 * Usage:
 * import DogImageSelector from '@/components/DogImageSelector';
 * <DogImageSelector targetUrl="https://example.com/target.jpg" />
 */

'use client';

import { useState } from 'react';
import Image from 'next/image';
import { motion } from 'framer-motion';

interface ImageResult {
  url: string;
  cloudinaryUrl?: string; // Optional Cloudinary URL with color adjustments
  score: number;
  dominant_colors: string[];
  photographer?: string;
  photographerUrl?: string;
  width?: number;
  height?: number;
}

interface Recommendations {
  hero?: string;
  gallery?: string;
  details?: string;
}

interface ApiResponse {
  success: boolean;
  results?: ImageResult[];
  recommendations?: Recommendations;
  error?: string;
  count?: number;
}

export default function DogImageSelector({ targetUrl }: { targetUrl: string }) {
  const [loading, setLoading] = useState(false);
  const [results, setResults] = useState<ImageResult[]>([]);
  const [recommendations, setRecommendations] = useState<Recommendations | null>(null);
  const [error, setError] = useState<string | null>(null);

  const handleSearch = async () => {
    if (!targetUrl) {
      setError('Please provide a target image URL');
      return;
    }

    setLoading(true);
    setError(null);
    setResults([]);
    setRecommendations(null);

    try {
      const response = await fetch('/api/selectDogImages', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ targetUrl }),
      });

      // Sprawdź czy odpowiedź jest prawidłowa
      if (!response.ok) {
        if (response.status === 404) {
          throw new Error('API nie jest dostępne w trybie static export. Użyj narzędzia lokalnie w trybie development.');
        }
        throw new Error(`HTTP ${response.status}: ${response.statusText}`);
      }

      // Sprawdź czy odpowiedź to JSON
      const contentType = response.headers.get('content-type');
      if (!contentType || !contentType.includes('application/json')) {
        const text = await response.text();
        throw new Error(`Odpowiedź nie jest JSON. Status: ${response.status}, Content-Type: ${contentType}, Body: ${text.substring(0, 100)}`);
      }

      const data: ApiResponse = await response.json();

      if (!data.success) {
        throw new Error(data.error || 'Failed to fetch images');
      }

      if (data.results) {
        setResults(data.results);
      }

      if (data.recommendations) {
        setRecommendations(data.recommendations);
      }
    } catch (err) {
      setError(err instanceof Error ? err.message : 'An error occurred');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="w-full max-w-6xl mx-auto p-6 bg-neutral-cream">
      <div className="mb-6">
        <h2 className="text-2xl md:text-3xl font-semibold mb-4 text-primary-dark-brown">
          Selekcja Zdjęć Psów
        </h2>
        
        <div className="flex flex-col sm:flex-row gap-4 mb-4">
          <input
            type="text"
            value={targetUrl}
            onChange={(e) => {
              // Allow parent to control URL if needed
            }}
            placeholder="URL obrazu referencyjnego"
            className="flex-1 px-4 py-2 border-2 border-primary-brown/30 rounded-lg bg-neutral-light-beige text-primary-dark-brown placeholder:text-neutral-medium-gray focus:outline-none focus:border-accent-gold transition-colors"
            readOnly
          />
          <motion.button
            onClick={handleSearch}
            disabled={loading || !targetUrl}
            whileHover={{ scale: loading || !targetUrl ? 1 : 1.02 }}
            whileTap={{ scale: loading || !targetUrl ? 1 : 0.98 }}
            className="px-6 py-2 bg-accent-gold text-primary-dark-brown rounded-lg font-semibold hover:bg-accent-gold/90 disabled:opacity-50 disabled:cursor-not-allowed transition-colors shadow-md"
          >
            {loading ? 'Szukanie...' : 'Znajdź Pasujące Zdjęcia'}
          </motion.button>
        </div>

        {error && (
          <motion.div
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            className="mb-4 p-4 bg-red-50 border-2 border-red-300 text-red-800 rounded-lg"
          >
            <strong>Błąd:</strong> {error}
          </motion.div>
        )}

        {recommendations && (
          <motion.div
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            className="mb-4 p-4 bg-green-50 border-2 border-green-300 text-green-800 rounded-lg"
          >
            <h3 className="font-heading font-semibold mb-2 text-primary-dark-brown">Rekomendacje:</h3>
            <ul className="list-disc list-inside space-y-1">
              {recommendations.hero && (
                <li>
                  Hero: <a href={recommendations.hero} target="_blank" rel="noopener noreferrer" className="underline text-accent-gold hover:text-primary-brown transition-colors">Zobacz</a>
                </li>
              )}
              {recommendations.gallery && (
                <li>
                  Galeria: <a href={recommendations.gallery} target="_blank" rel="noopener noreferrer" className="underline text-accent-gold hover:text-primary-brown transition-colors">Zobacz</a>
                </li>
              )}
              {recommendations.details && (
                <li>
                  Szczegóły: <a href={recommendations.details} target="_blank" rel="noopener noreferrer" className="underline text-accent-gold hover:text-primary-brown transition-colors">Zobacz</a>
                </li>
              )}
            </ul>
          </motion.div>
        )}
      </div>

      {results.length > 0 && (
        <div>
          <h3 className="text-xl md:text-2xl font-semibold mb-6 text-primary-dark-brown">
            Top {results.length} Pasujących Zdjęć
          </h3>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {results.map((result, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.1 }}
                whileHover={{ y: -5 }}
                className="border-2 border-primary-brown/20 rounded-xl overflow-hidden shadow-lg hover:shadow-xl transition-all bg-white"
              >
                {/* Image */}
                <div className="relative w-full h-48 bg-neutral-light-beige">
                  <Image
                    src={result.cloudinaryUrl || result.url}
                    alt={`Zdjęcie psa ${index + 1}`}
                    fill
                    className="object-cover"
                    unoptimized // Pexels/Unsplash images are already optimized
                  />
                  {result.cloudinaryUrl && (
                    <div className="absolute bottom-2 left-2 bg-accent-gold/90 text-primary-dark-brown px-2 py-1 rounded text-xs font-semibold">
                      ✨ Dopasowane kolory
                    </div>
                  )}
                  {/* Score badge */}
                  <div className="absolute top-3 right-3 bg-primary-dark-brown/90 text-accent-gold px-3 py-1 rounded-full text-sm font-semibold shadow-md">
                    {result.score}%
                  </div>
                </div>

                {/* Info */}
                <div className="p-4 bg-white">
                  {/* Dominant colors */}
                  <div className="mb-3">
                    <p className="text-sm font-semibold mb-2 text-primary-dark-brown">
                      Dominujące Kolory:
                    </p>
                    <div className="flex flex-wrap gap-2">
                      {result.dominant_colors.map((color, colorIdx) => (
                        <div
                          key={colorIdx}
                          className="flex items-center gap-1.5 bg-neutral-light-beige px-2 py-1 rounded-md"
                        >
                          <div
                            className="w-6 h-6 rounded border-2 border-primary-brown/30 shadow-sm"
                            style={{ backgroundColor: color }}
                            title={color}
                          />
                          <span className="text-xs text-primary-dark-brown font-mono">{color}</span>
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* Photographer credit */}
                  {result.photographer && (
                    <p className="text-xs text-neutral-medium-gray mb-2">
                      Zdjęcie:{' '}
                      {result.photographerUrl ? (
                        <a
                          href={result.photographerUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="underline text-accent-gold hover:text-primary-brown transition-colors"
                        >
                          {result.photographer}
                        </a>
                      ) : (
                        result.photographer
                      )}
                    </p>
                  )}

                  {/* Dimensions */}
                  {result.width && result.height && (
                    <p className="text-xs text-neutral-medium-gray mb-3">
                      {result.width} × {result.height}px
                    </p>
                  )}

                  {/* Download link */}
                  <a
                    href={result.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="mt-2 inline-block text-xs text-accent-gold hover:text-primary-brown underline font-semibold transition-colors"
                  >
                    Zobacz Pełny Rozmiar →
                  </a>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      )}

      {loading && (
        <div className="text-center py-12">
          <div className="inline-block animate-spin rounded-full h-10 w-10 border-3 border-accent-gold border-t-transparent"></div>
          <p className="mt-4 text-primary-dark-brown font-semibold">Analizowanie zdjęć...</p>
          <p className="mt-2 text-sm text-neutral-medium-gray">To może chwilę potrwać</p>
        </div>
      )}
    </div>
  );
}
