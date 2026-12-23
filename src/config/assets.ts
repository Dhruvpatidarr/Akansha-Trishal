/**
 * Resolves a `public/` asset path against Vite's configured `BASE_URL`
 * (`/` in root deployments, `/Akansha-Trishal/` on GitHub Pages) without
 * duplicating slashes or hardcoding a repository prefix.
 */
export function withBase(path: string): string {
  const base =
    typeof import.meta !== 'undefined' && import.meta.env?.BASE_URL
      ? import.meta.env.BASE_URL
      : '/';
  const normalizedBase = base.endsWith('/') ? base : `${base}/`;
  const normalizedPath = path.replace(/^\/+/, '');
  return `${normalizedBase}${normalizedPath}`;
}

/**
 * Centralized asset paths.
 * Original unmodified religious artwork lives in /images/ at the workspace root.
 * Web-resized copies (preserving transparency and proportions) are served from /public/images/.
 */
export const ASSETS = {
  ganeshJi: withBase('images/ganeshji.png'),
  shrinathJi: withBase('images/Shrinathji.png'),
  shrinathJiBg: withBase('images/Shrinathji-bg.png'),
  shrinathJiBgAlt: withBase('images/shrinathji-bg2.png'),
  /**
   * Instrumental background music track ("A Thousand Years").
   * Never autoplays; only loaded and played after the guest clicks the music button.
   */
  backgroundMusic: withBase('audio/wedding-theme.mp3'),
} as const;
