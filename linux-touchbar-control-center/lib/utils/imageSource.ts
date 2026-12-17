import { existsSync, readFileSync } from 'fs';
import path from 'path';
import { createLogger } from 'react-drm';

const log = createLogger('image-assets');
const cache = new Map<string, string | null>();

type ImageFit = 'xMidYMid meet' | 'xMidYMid slice';

/** Return an SVG source for librsvg, scaling raster images to the requested box. */
export function imageSource(
  file: string | null | undefined,
  width: number,
  height: number,
  fit: ImageFit,
): string | null {
  if (!file) return null;

  const resolved = path.resolve(file);
  const key = `${resolved}\0${width}x${height}\0${fit}`;
  if (cache.has(key)) return cache.get(key)!;

  if (!existsSync(resolved)) {
    log.warn(`image file not found: ${resolved}`);
    cache.set(key, null);
    return null;
  }

  if (/\.svg$/i.test(resolved)) {
    cache.set(key, resolved);
    return resolved;
  }

  const mime = /\.jpe?g$/i.test(resolved) ? 'image/jpeg'
    : /\.webp$/i.test(resolved) ? 'image/webp'
    : /\.png$/i.test(resolved) ? 'image/png'
    : null;
  if (!mime) {
    log.warn(`unsupported image file type: ${resolved}`);
    cache.set(key, null);
    return null;
  }

  try {
    const data = readFileSync(resolved).toString('base64');
    const source = `<svg xmlns="http://www.w3.org/2000/svg" xmlns:xlink="http://www.w3.org/1999/xlink" viewBox="0 0 ${width} ${height}">` +
      `<image width="${width}" height="${height}" preserveAspectRatio="${fit}" xlink:href="data:${mime};base64,${data}"/></svg>`;
    cache.set(key, source);
    return source;
  } catch (error) {
    log.warn(`could not read image file ${resolved}:`, error instanceof Error ? error.message : error);
    cache.set(key, null);
    return null;
  }
}
