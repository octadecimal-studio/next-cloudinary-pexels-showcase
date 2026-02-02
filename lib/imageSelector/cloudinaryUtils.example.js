/**
 * Example usage of generateCloudinaryUrl
 * 
 * This file demonstrates how to use the Cloudinary URL generator
 * with color adjustments based on dominant colors.
 */

import { generateCloudinaryUrl, generateCloudinaryUrls, adjustmentPresets } from './cloudinaryUtils';

// Example 1: Basic usage with dominant colors
const example1 = () => {
  const imageUrl = 'https://images.pexels.com/photos/1108099/pexels-photo-1108099.jpeg';
  const dominantColors = ['#D4B89A', '#A6896F', '#E8D4C0'];
  const targetPalette = ['#8B6F47', '#D4AF37', '#F5F1E8'];

  const adjustedUrl = generateCloudinaryUrl(imageUrl, {
    dominant_colors: dominantColors,
    target_palette: targetPalette,
    width: 1920,
    quality: 85,
    format: 'webp',
  });

  console.log('Adjusted URL:', adjustedUrl);
  // Output: https://res.cloudinary.com/{cloud_name}/image/fetch/f_webp,q_85,w_1920,e_saturation:10,e_vibrance:15,.../https://images.pexels.com/...
};

// Example 2: Using preset adjustments
const example2 = () => {
  const imageUrl = 'https://images.pexels.com/photos/1805164/pexels-photo-1805164.jpeg';

  const adjustedUrl = generateCloudinaryUrl(imageUrl, {
    ...adjustmentPresets.warmVintage,
    width: 1920,
    height: 1080,
    aspectRatio: '16:9',
  });

  console.log('Preset adjusted URL:', adjustedUrl);
};

// Example 3: Batch processing multiple images
const example3 = () => {
  const images = [
    {
      url: 'https://images.pexels.com/photos/1108099/pexels-photo-1108099.jpeg',
      dominant_colors: ['#D4B89A', '#A6896F'],
    },
    {
      url: 'https://images.pexels.com/photos/1805164/pexels-photo-1805164.jpeg',
      dominant_colors: ['#C9A682', '#9D7A5A'],
    },
  ];

  const adjustedUrls = generateCloudinaryUrls(images, {
    target_palette: ['#8B6F47', '#D4AF37', '#F5F1E8'],
    width: 1920,
    quality: 'auto',
    format: 'auto',
  });

  console.log('Batch adjusted URLs:', adjustedUrls);
};

// Example 4: Custom adjustments override
const example4 = () => {
  const imageUrl = 'https://images.pexels.com/photos/2023384/pexels-photo-2023384.jpeg';

  const adjustedUrl = generateCloudinaryUrl(imageUrl, {
    dominant_colors: ['#CBA78D', '#A48566'],
    custom: {
      saturation: 15,
      contrast: 10,
      brightness: -5,
      effects: ['auto_color', 'auto_contrast'],
    },
    width: 1280,
  });

  console.log('Custom adjusted URL:', adjustedUrl);
};

// Example 5: Integration with image selector results
const example5 = async () => {
  // After getting results from getBestDogPhotos
  const selectorResults = [
    {
      url: 'https://images.pexels.com/photos/1108099/pexels-photo-1108099.jpeg',
      score: 94,
      dominant_colors: ['#D4B89A', '#A6896F', '#E8D4C0'],
    },
    // ... more results
  ];

  const targetPalette = ['#8B6F47', '#D4AF37', '#F5F1E8'];

  const cloudinaryUrls = selectorResults.map(result => ({
    ...result,
    cloudinaryUrl: generateCloudinaryUrl(result.url, {
      dominant_colors: result.dominant_colors,
      target_palette: targetPalette,
      width: 1920,
      quality: 85,
      format: 'webp',
    }),
  }));

  console.log('Results with Cloudinary URLs:', cloudinaryUrls);
};

export { example1, example2, example3, example4, example5 };
