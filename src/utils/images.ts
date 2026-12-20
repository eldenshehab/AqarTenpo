/**
 * Resize helpers for remote images.
 * Unsplash serves any width/quality from the same photo id, so cards and
 * galleries can ask for the size they actually render instead of a 1200px file.
 */
const UNSPLASH = /^https:\/\/images\.unsplash\.com\//;

export function imgUrl(src: string, width: number, quality = 58): string {
  if (!src || !UNSPLASH.test(src)) return src;
  return src
    .replace(/([?&])w=\d+/, `$1w=${width}`)
    .replace(/([?&])q=\d+/, `$1q=${quality}`);
}
