// Helper do ścieżek obrazów - działa w dev i production.
// Przy NEXT_DEPLOY_TO_ROOT (subdomena) serwujemy z roota; NEXT_PUBLIC_* potrzebne w przeglądarce.
export function getAssetPath(relativePath: string): string {
  const deployToRoot =
    process.env.NEXT_DEPLOY_TO_ROOT || process.env.NEXT_PUBLIC_NEXT_DEPLOY_TO_ROOT;
  const basePath =
    process.env.NODE_ENV === 'production' && !deployToRoot
      ? '/hodowla-psow-rasowych'
      : '';
  const cleanPath = relativePath.startsWith('/') ? relativePath : `/${relativePath}`;
  return `${basePath}${cleanPath}`;
}

// Alias dla kompatybilności
export const getImagePath = getAssetPath;
