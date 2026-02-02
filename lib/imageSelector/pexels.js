/**
 * Pexels API Integration
 * Fetches dog photos from Pexels API
 * 
 * Environment setup:
 * - Add PEXELS_API_KEY to .env file
 * 
 * Usage:
 * import { fetchPexelsPhotos } from '@/lib/imageSelector/pexels';
 * const photos = await fetchPexelsPhotos('dog portrait', 20);
 */

import axios from 'axios';

const PEXELS_API_BASE = 'https://api.pexels.com/v1';

/**
 * Fetches photos from Pexels API
 * @param {string} query - Search query (e.g., "dog portrait")
 * @param {number} per_page - Number of results (max 80)
 * @returns {Promise<Array<{url: string, photographer: string, photographerUrl: string, width: number, height: number}>>}
 */
export async function fetchPexelsPhotos(query, per_page = 20) {
  const apiKey = process.env.PEXELS_API_KEY;

  if (!apiKey) {
    throw new Error('PEXELS_API_KEY is not set in environment variables');
  }

  if (!query || typeof query !== 'string') {
    throw new Error('Query must be a non-empty string');
  }

  if (per_page < 1 || per_page > 80) {
    throw new Error('per_page must be between 1 and 80');
  }

  try {
    const response = await axios.get(`${PEXELS_API_BASE}/search`, {
      params: {
        query,
        per_page,
        orientation: 'landscape', // Better for hero/gallery images
      },
      headers: {
        'Authorization': apiKey,
      },
      timeout: 10000, // 10 second timeout
    });

    if (!response.data || !response.data.photos) {
      throw new Error('Invalid response from Pexels API');
    }

    // Extract image URLs and metadata
    const photos = response.data.photos.map(photo => ({
      url: photo.src.large || photo.src.original, // Prefer large, fallback to original
      originalUrl: photo.src.original,
      photographer: photo.photographer,
      photographerUrl: photo.photographer_url,
      width: photo.width,
      height: photo.height,
      avgColor: photo.avg_color, // Average color from Pexels
      id: photo.id,
    }));

    return photos;
  } catch (error) {
    if (error.response) {
      // API returned error status
      if (error.response.status === 401) {
        throw new Error('Invalid PEXELS_API_KEY');
      } else if (error.response.status === 429) {
        throw new Error('Pexels API rate limit exceeded. Please try again later.');
      } else {
        throw new Error(`Pexels API error: ${error.response.status} ${error.response.statusText}`);
      }
    } else if (error.request) {
      // Request made but no response
      throw new Error('No response from Pexels API. Check your internet connection.');
    } else {
      // Error setting up request
      throw new Error(`Failed to fetch from Pexels: ${error.message}`);
    }
  }
}
