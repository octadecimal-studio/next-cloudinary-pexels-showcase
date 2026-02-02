/**
 * Image Selector Orchestrator
 * Main module that coordinates fetching and analyzing dog photos
 * 
 * Usage:
 * import { getBestDogPhotos } from '@/lib/imageSelector';
 * const results = await getBestDogPhotos('https://example.com/target.jpg');
 */

import { fetchPexelsPhotos } from './pexels';
import { analyzeImagesAgainstTarget, analyzeWithAvgColors } from './openaiAnalysis';
export { generateCloudinaryUrl, generateCloudinaryUrls, adjustmentPresets } from './cloudinaryUtils';

/**
 * Fetches and analyzes dog photos to find best matches for target image
 * @param {string} targetImageUrl - URL of the target/reference image
 * @param {Object} options - Configuration options
 * @param {number} options.maxResults - Maximum number of results to return (default: 10)
 * @param {boolean} options.useOpenAI - Whether to use OpenAI for analysis (default: true)
 * @returns {Promise<Array<{url: string, score: number, dominant_colors: string[], photographer?: string, photographerUrl?: string}>>}
 */
export async function getBestDogPhotos(targetImageUrl, options = {}) {
  const {
    maxResults = 10,
    useOpenAI = true,
  } = options;

  if (!targetImageUrl || typeof targetImageUrl !== 'string') {
    throw new Error('targetImageUrl must be a non-empty string');
  }

  // Search terms for dog photos - tylko tematyczne: psy z hodowli, szczenięta, wystawy
  // Używamy bardziej ogólnych zapytań, które zwracają więcej wyników, ale filtrujemy po stronie klienta
  const searchTerms = [
    'dog portrait',
    'puppy',
    'dog',
    'purebred dog',
    'dog show',
    'dog breeding',
  ];

  console.log('🔍 Fetching photos from Pexels...');
  
  // Fetch photos from all search terms - zwiększamy liczbę zdjęć dla większej różnorodności
  const allPhotos = [];
  const perTerm = Math.ceil(maxResults * 2 / searchTerms.length); // Pobierz więcej, aby mieć zapas do filtrowania

  for (const term of searchTerms) {
    try {
      const photos = await fetchPexelsPhotos(term, perTerm);
      allPhotos.push(...photos);
      console.log(`  ✓ Found ${photos.length} photos for "${term}"`);
    } catch (error) {
      console.error(`  ✗ Error fetching "${term}": ${error.message}`);
      // Continue with other terms
    }
  }

  if (allPhotos.length === 0) {
    throw new Error('No photos found. Check PEXELS_API_KEY and search terms.');
  }

  console.log(`📊 Total photos fetched: ${allPhotos.length}`);

  // Extract URLs for analysis
  const candidateUrls = allPhotos.map(photo => photo.url);

  let analyzedResults;
  
  if (useOpenAI && process.env.OPENAI_API_KEY) {
    console.log('🤖 Analyzing images with OpenAI...');
    try {
      // Timeout dla OpenAI (30 sekund)
      const timeoutPromise = new Promise((_, reject) => 
        setTimeout(() => reject(new Error('OpenAI timeout after 30s')), 30000)
      );
      
      analyzedResults = await Promise.race([
        analyzeImagesAgainstTarget(targetImageUrl, candidateUrls),
        timeoutPromise
      ]);
      
      console.log(`  ✓ Analyzed ${analyzedResults.length} images`);
    } catch (error) {
      console.warn(`  ⚠ OpenAI analysis failed: ${error.message}`);
      console.log('  ↳ Falling back to simple color matching...');
      // Fallback to average color matching
      const targetAvgColor = '#CBA78D'; // Default target color (can be extracted from target image)
      analyzedResults = analyzeWithAvgColors(
        targetAvgColor,
        allPhotos.map(photo => ({ url: photo.url, avgColor: photo.avgColor }))
      );
    }
  } else {
    console.log('🎨 Using simple color matching (OpenAI not available)...');
    const targetAvgColor = '#CBA78D'; // Default target color
    analyzedResults = analyzeWithAvgColors(
      targetAvgColor,
      allPhotos.map(photo => ({ url: photo.url, avgColor: photo.avgColor }))
    );
  }

  // Enrich results with photographer info
  const enrichedResults = analyzedResults.map(result => {
    const originalPhoto = allPhotos.find(photo => photo.url === result.url);
    return {
      ...result,
      photographer: originalPhoto?.photographer,
      photographerUrl: originalPhoto?.photographerUrl,
      width: originalPhoto?.width,
      height: originalPhoto?.height,
    };
  });

  // Sort by score (descending) and return top results
  const sortedResults = enrichedResults.sort((a, b) => b.score - a.score);
  const topResults = sortedResults.slice(0, maxResults);

  console.log(`✅ Returning top ${topResults.length} results`);

  return topResults;
}

/**
 * Get recommendations for image usage
 * @param {Array} results - Results from getBestDogPhotos
 * @returns {Object} Recommendations
 */
export function getUsageRecommendations(results) {
  if (!results || results.length === 0) {
    return {
      hero: null,
      gallery: null,
      details: null,
    };
  }

  // Hero: highest score, landscape orientation
  const hero = results
    .filter(r => r.width && r.height && r.width / r.height >= 1.5)
    .sort((a, b) => b.score - a.score)[0] || results[0];

  // Gallery: high score, good aspect ratio
  const gallery = results
    .filter(r => r !== hero)
    .sort((a, b) => b.score - a.score)[0] || results[1] || results[0];

  // Details: any remaining high-scoring image
  const details = results
    .filter(r => r !== hero && r !== gallery)
    .sort((a, b) => b.score - a.score)[0] || results[2] || results[0];

  return {
    hero: hero?.url || null,
    gallery: gallery?.url || null,
    details: details?.url || null,
  };
}
