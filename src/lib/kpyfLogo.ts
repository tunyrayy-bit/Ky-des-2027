/**
 * Official Kwara Progressive Youth Forum (KPYF) logo.
 * Uses the user-provided official logo image directly from /public so it stays
 * sharp, bold, and same-origin (no canvas CORS tainting).
 */
export const KPYF_LOGO_URL = '/assets/aistudio/NEW_UPDATED_LOGO_7b984e82.jpeg';

let cachedLogoPromise: Promise<HTMLImageElement> | null = null;

export function loadOfficialKpyfLogo(): Promise<HTMLImageElement> {
  if (cachedLogoPromise) {
    return cachedLogoPromise;
  }

  cachedLogoPromise = new Promise<HTMLImageElement>((resolve, reject) => {
    const img = new Image();
    img.crossOrigin = 'anonymous';
    img.onload = () => resolve(img);
    img.onerror = (err) => {
      cachedLogoPromise = null;
      reject(err);
    };
    img.src = KPYF_LOGO_URL;
  });

  return cachedLogoPromise;
}
