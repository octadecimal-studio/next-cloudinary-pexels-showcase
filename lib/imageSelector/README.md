# Image Selector Module

Complete image selection and color analysis module for finding matching dog photos.

## Installation

```bash
npm install axios openai
```

## Environment Setup

Add to `.env` file:

```
PEXELS_API_KEY=your_pexels_api_key_here
OPENAI_API_KEY=your_openai_api_key_here
```

Get API keys:
- Pexels: https://www.pexels.com/api/
- OpenAI: https://platform.openai.com/api-keys

## Usage

### Basic Usage

```javascript
import { getBestDogPhotos } from '@/lib/imageSelector';

const results = await getBestDogPhotos('https://example.com/target-image.jpg');
// Returns top 10 matching images with scores and colors
```

### Via API Route

```javascript
// Client-side
const response = await fetch('/api/selectDogImages', {
  method: 'POST',
  headers: { 'Content-Type': 'application/json' },
  body: JSON.stringify({ targetUrl: 'https://example.com/target.jpg' }),
});

const data = await response.json();
console.log(data.results); // Top 10 images
console.log(data.recommendations); // Usage suggestions
```

### React Component

```tsx
import DogImageSelector from '@/components/DogImageSelector';

<DogImageSelector targetUrl="https://example.com/target.jpg" />
```

## Module Structure

- `pexels.js` - Pexels API integration
- `openaiAnalysis.js` - OpenAI Vision API for color analysis
- `cloudinaryUtils.js` - Cloudinary URL generator with color adjustments
- `index.js` - Main orchestrator function
- `app/api/selectDogImages/route.ts` - Next.js API route
- `components/DogImageSelector.tsx` - Example React component

## How It Works

1. **Fetch Photos**: Searches Pexels with multiple dog-related queries (~50 photos)
2. **Analyze**: Uses OpenAI Vision API (gpt-4o) to:
   - Extract dominant colors from target and candidates
   - Compare color palettes
   - Score visual similarity (0-100)
3. **Rank**: Sorts by score and returns top 10
4. **Recommend**: Suggests usage (hero/gallery/details)

## Error Handling

- Missing API keys → Clear error messages
- Rate limits → 429 status with retry info
- Invalid URLs → 400 validation errors
- No results → 404 with helpful message
- Network errors → Graceful fallback to simple color matching

## Testing

```bash
# Test API route
curl -X POST http://localhost:3000/api/selectDogImages \
  -H "Content-Type: application/json" \
  -d '{"targetUrl": "https://example.com/target.jpg"}'
```

## Cloudinary URL Generation

Generate Cloudinary URLs with automatic color adjustments:

```javascript
import { generateCloudinaryUrl, adjustmentPresets } from '@/lib/imageSelector';

// With dominant colors analysis
const adjustedUrl = generateCloudinaryUrl(imageUrl, {
  dominant_colors: ['#CBA78D', '#A48566', '#E5D7C8'],
  target_palette: ['#8B6F47', '#D4AF37', '#F5F1E8'],
  width: 1920,
  quality: 85,
  format: 'webp',
});

// Using presets
const presetUrl = generateCloudinaryUrl(imageUrl, {
  ...adjustmentPresets.warmVintage,
  width: 1920,
});

// Batch processing
import { generateCloudinaryUrls } from '@/lib/imageSelector';
const adjustedUrls = generateCloudinaryUrls(images, {
  target_palette: ['#8B6F47', '#D4AF37'],
  width: 1920,
});
```

**Features:**
- Automatic color matching based on dominant colors
- Supports external URLs (Pexels, Unsplash) via fetch URL
- Preset adjustments for common styles
- Custom transformation overrides

## Production Considerations

- **Rate Limits**: Pexels (200/hour), OpenAI (varies by plan)
- **Costs**: OpenAI Vision API charges per image analyzed
- **Caching**: Consider caching results for same targetUrl
- **Fallback**: Module falls back to simple color matching if OpenAI fails
- **Image URLs**: Ensure targetUrl is publicly accessible
- **Cloudinary**: Requires NEXT_PUBLIC_CLOUDINARY_CLOUD_NAME in .env

## Model Choice

Using `gpt-4o` for vision:
- Best image understanding
- Accurate color extraction
- Good similarity scoring
- Alternative: `gpt-4o-mini` for cost efficiency (slightly less accurate)
