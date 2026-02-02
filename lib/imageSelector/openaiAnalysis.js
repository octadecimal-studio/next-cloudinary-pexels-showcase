/**
 * OpenAI Image Analysis
 * Uses OpenAI Vision API to analyze images and extract colors
 * 
 * Environment setup:
 * - Add OPENAI_API_KEY to .env file
 * 
 * Model: gpt-4o (or gpt-4o-mini for cost efficiency)
 * - Supports vision/image analysis
 * - Can extract colors and compare images
 * - Better than gpt-4-turbo for image understanding
 * 
 * Usage:
 * import { analyzeImagesAgainstTarget } from '@/lib/imageSelector/openaiAnalysis';
 * const results = await analyzeImagesAgainstTarget(targetUrl, candidateUrls);
 */

import OpenAI from 'openai';

// Lazy initialization - only create client when needed
let openai = null;

function getOpenAIClient() {
  if (!openai) {
    const apiKey = process.env.OPENAI_API_KEY;
    if (!apiKey) {
      throw new Error('OPENAI_API_KEY is not set in environment variables');
    }
    openai = new OpenAI({
      apiKey,
    });
  }
  return openai;
}

/**
 * Analyzes candidate images against a target image using OpenAI Vision API
 * @param {string} targetUrl - URL of the target/reference image
 * @param {Array<string>} candidateUrls - Array of candidate image URLs
 * @returns {Promise<Array<{url: string, score: number, dominant_colors: string[]}>>}
 */
export async function analyzeImagesAgainstTarget(targetUrl, candidateUrls) {
  const apiKey = process.env.OPENAI_API_KEY;

  if (!apiKey) {
    throw new Error('OPENAI_API_KEY is not set in environment variables');
  }

  if (!targetUrl || typeof targetUrl !== 'string') {
    throw new Error('targetUrl must be a non-empty string');
  }

  if (!Array.isArray(candidateUrls) || candidateUrls.length === 0) {
    throw new Error('candidateUrls must be a non-empty array');
  }

  // Limit to 20 candidates per batch to avoid token limits
  const batchSize = 20;
  const batches = [];
  for (let i = 0; i < candidateUrls.length; i += batchSize) {
    batches.push(candidateUrls.slice(i, i + batchSize));
  }

  const allResults = [];

  for (const batch of batches) {
    try {
      const results = await analyzeBatch(targetUrl, batch);
      allResults.push(...results);
    } catch (error) {
      console.error(`Error analyzing batch: ${error.message}`);
      // Continue with other batches even if one fails
    }
  }

  return allResults;
}

/**
 * Analyzes a batch of candidate images
 * @param {string} targetUrl - Target image URL
 * @param {Array<string>} candidateUrls - Batch of candidate URLs
 * @returns {Promise<Array>}
 */
async function analyzeBatch(targetUrl, candidateUrls) {
  // Build prompt for color extraction and comparison
  const prompt = `You are an expert image color analyst. Analyze the following images:

TARGET IMAGE: [Image 0]
CANDIDATE IMAGES: [Images 1-${candidateUrls.length}]

For each candidate image, provide:
1. Top 3 dominant colors in HEX format (e.g., #CBA78D)
2. Color similarity score (0-100) comparing candidate colors to target image colors
3. Overall visual match score (0-100) considering:
   - Color palette similarity
   - Lighting style (natural, warm, cool)
   - Composition quality
   - Professional appearance

Return a JSON array with this structure:
[
  {
    "index": 1,
    "dominant_colors": ["#HEX1", "#HEX2", "#HEX3"],
    "color_similarity": 85,
    "visual_match": 90,
    "score": 88
  },
  ...
]

Where "score" is the average of color_similarity and visual_match, rounded to nearest integer.
Only return valid JSON, no markdown, no explanations.`;

  // Build messages with images
  const messages = [
    {
      role: 'user',
      content: [
        { type: 'text', text: prompt },
        {
          type: 'image_url',
          image_url: { url: targetUrl },
        },
        ...candidateUrls.map(url => ({
          type: 'image_url',
          image_url: { url },
        })),
      ],
    },
  ];

  try {
    const client = getOpenAIClient();
    const response = await client.chat.completions.create({
      model: 'gpt-4o', // Using gpt-4o for best vision capabilities
      // Alternative: 'gpt-4o-mini' for cost efficiency (slightly less accurate)
      messages,
      max_tokens: 2000,
      temperature: 0.3, // Lower temperature for more consistent analysis
      response_format: { type: 'json_object' }, // Force JSON response
    });

    const content = response.choices[0]?.message?.content;
    if (!content) {
      throw new Error('No response from OpenAI');
    }

    // Parse JSON response
    let parsed;
    try {
      // Try parsing as JSON object first
      const jsonObj = JSON.parse(content);
      // If it's an object with a results array, extract it
      if (jsonObj.results && Array.isArray(jsonObj.results)) {
        parsed = jsonObj.results;
      } else if (Array.isArray(jsonObj)) {
        parsed = jsonObj;
      } else {
        // Try to find array in the response
        const arrayMatch = content.match(/\[[\s\S]*\]/);
        if (arrayMatch) {
          parsed = JSON.parse(arrayMatch[0]);
        } else {
          throw new Error('Could not find array in response');
        }
      }
    } catch (parseError) {
      // Fallback: try to extract JSON array from text
      const arrayMatch = content.match(/\[[\s\S]*\]/);
      if (arrayMatch) {
        parsed = JSON.parse(arrayMatch[0]);
      } else {
        throw new Error(`Failed to parse OpenAI response: ${parseError.message}`);
      }
    }

    // Map results to candidate URLs
    const results = parsed.map((item, idx) => {
      const candidateIndex = item.index !== undefined ? item.index - 1 : idx;
      const candidateUrl = candidateUrls[candidateIndex];

      if (!candidateUrl) {
        return null;
      }

      return {
        url: candidateUrl,
        score: item.score || item.visual_match || item.color_similarity || 0,
        dominant_colors: item.dominant_colors || [],
        color_similarity: item.color_similarity,
        visual_match: item.visual_match,
      };
    }).filter(Boolean); // Remove null entries

    return results;
  } catch (error) {
    // Check if it's an OpenAI API error
    const isOpenAIError = error && typeof error === 'object' && 'status' in error && 'message' in error;
    if (isOpenAIError) {
      if (error.status === 401) {
        throw new Error('Invalid OPENAI_API_KEY');
      } else if (error.status === 429) {
        throw new Error('OpenAI API rate limit exceeded. Please try again later.');
      } else if (error.status === 400) {
        throw new Error(`OpenAI API error: ${error.message}. Check image URLs are accessible.`);
      } else {
        throw new Error(`OpenAI API error: ${error.status} ${error.message}`);
      }
    } else {
      throw new Error(`Failed to analyze images: ${error.message}`);
    }
  }
}

/**
 * Fallback: Simple color extraction using average colors from Pexels
 * Use this if OpenAI API is unavailable or for faster processing
 * @param {string} targetAvgColor - Target average color (HEX)
 * @param {Array<{url: string, avgColor: string}>} candidates - Candidate images with avgColor
 * @returns {Array<{url: string, score: number, dominant_colors: string[]}>}
 */
export function analyzeWithAvgColors(targetAvgColor, candidates) {
  if (!targetAvgColor || !candidates || candidates.length === 0) {
    return [];
  }

  const targetRgb = hexToRgb(targetAvgColor);
  if (!targetRgb) {
    return [];
  }

  return candidates.map(candidate => {
    const candidateRgb = hexToRgb(candidate.avgColor || '#000000');
    if (!candidateRgb) {
      return {
        url: candidate.url,
        score: 0,
        dominant_colors: [candidate.avgColor || '#000000'],
      };
    }

    // Calculate color distance
    const distance = colorDistance(targetRgb, candidateRgb);
    const maxDistance = 441; // sqrt(255^2 * 3)
    const similarity = Math.max(0, 100 - (distance / maxDistance * 100));

    return {
      url: candidate.url,
      score: Math.round(similarity),
      dominant_colors: [candidate.avgColor || '#000000'],
    };
  });
}

/**
 * Helper: Convert HEX to RGB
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
 * Helper: Calculate color distance
 */
function colorDistance(rgb1, rgb2) {
  const dr = rgb1.r - rgb2.r;
  const dg = rgb1.g - rgb2.g;
  const db = rgb1.b - rgb2.b;
  return Math.sqrt(dr * dr + dg * dg + db * db);
}
