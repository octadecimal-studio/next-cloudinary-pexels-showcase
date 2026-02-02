// Helper do ścieżek obrazów - działa w dev i production
export function getAssetPath(relativePath: string): string {
  const basePath = process.env.NODE_ENV === 'production' ? '/hodowla-psow-rasowych' : '';
  // Zapewnij, że relativePath zaczyna się od /
  const cleanPath = relativePath.startsWith('/') ? relativePath : `/${relativePath}`;
  return `${basePath}${cleanPath}`;
}

// Alias dla kompatybilności
export const getImagePath = getAssetPath;
