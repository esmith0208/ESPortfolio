/**
 * Resolves root-relative public asset paths (e.g. "/assets/..." or "/favicon.ico")
 * against Vite's configured `import.meta.env.BASE_URL` so all images, videos,
 * and PDFs load reliably both at "/" and under GitHub Pages subpaths ("/<repo>/").
 */
export function assetUrl(path?: string): string {
  if (!path) return '';
  if (
    /^(?:[a-z]+:)?\/\//i.test(path) ||
    path.startsWith('data:') ||
    path.startsWith('blob:') ||
    path.startsWith('mailto:') ||
    path.startsWith('tel:') ||
    path.startsWith('#')
  ) {
    return path;
  }

  const base = import.meta.env.BASE_URL || '/';
  const normalizedBase = base.endsWith('/') ? base : `${base}/`;
  const cleanPath = path.startsWith('/') ? path.slice(1) : path;
  return `${normalizedBase}${cleanPath}`;
}
