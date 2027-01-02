export interface GalleryImage {
  key: string;
  url: string;
  lastModified: string | null;
  size: number | null;
}

export const CACHE_KEY = "gallery_images_cache";
export const CACHE_TTL_MS = 1000 * 60 * 30; // 30 minutes

export type Grouped = Record<string, GalleryImage[]>;

export interface ImageFile {
  file: File;
  filetype: string;
  filename: string;
  filesize: number;
  status: string;
  error: string | null;
}