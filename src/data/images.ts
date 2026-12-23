// Photos picked in /keystatic live in src/assets/photos. The JSON stores their path.
import type { ImageMetadata } from 'astro';

export interface Photo {
  src: ImageMetadata;
  alt: string;
}

const files = import.meta.glob<ImageMetadata>('/src/assets/photos/**/*.{jpg,jpeg,png,webp,avif}', { eager: true, import: 'default' });

/** The imported image behind a path saved by the editor */
export function imageFile(path: string): ImageMetadata {
  const file = files[path];
  if (!file) throw new Error(`Image "${path}" is listed in src/content but the file is missing`);
  return file;
}

/** Turns { src, alt } from a content file into a photo, or nothing when no image is set */
export function toPhoto(entry?: { src?: string | null; alt?: string } | null): Photo | undefined {
  return entry?.src ? { src: imageFile(entry.src), alt: entry.alt?.trim() ?? '' } : undefined;
}

/**
 * Like toPhoto, but gives nothing back when the file has not been added yet.
 * The extension does not matter: kitchen.jpg, kitchen.webp and kitchen.png all match.
 */
export function toPhotoIfPresent(entry?: { src?: string | null; alt?: string } | null): Photo | undefined {
  if (!entry?.src) return undefined;
  const base = entry.src.replace(/\.\w+$/, '');
  const key = Object.keys(files).find((path) => path.replace(/\.\w+$/, '') === base);
  if (!key) return undefined;
  const alt = entry.alt?.trim() ?? '';
  if (!alt) throw new Error(`Image "${entry.src}" has no alt text. Add it in /keystatic.`);
  return { src: files[key], alt };
}
