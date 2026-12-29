import { create } from "zustand";
import { CACHE_KEY, CACHE_TTL_MS, type GalleryImage } from "../types/types";
interface ImagesStore {
  images: GalleryImage[];
  setImages: (imgs: GalleryImage[]) => void;
  getImages: (forceRefresh?: boolean) => Promise<void>;
  totalImageCount: number;
  setTotalImageCount: (count: number) => void;
}

export const useImagesStore = create<ImagesStore>()((set, get) => ({
  images: [],
  setImages: (imgs) => set({ images: imgs }),
  getImages: async (forceRefresh = false) => {
    try {
      if (!forceRefresh) {
        const raw = sessionStorage.getItem(CACHE_KEY);
        if (raw) {
          const cached = JSON.parse(raw) as {
            images: GalleryImage[];
            savedAt: number;
          };
          if (Date.now() - cached.savedAt < CACHE_TTL_MS) {
            get().setImages(cached.images);
            return;
          }
        }
      }

      const res = await fetch("/api/images");
      const data = await res.json();
      get().setImages(data.images);
      sessionStorage.setItem(
        CACHE_KEY,
        JSON.stringify({ images: data.images, savedAt: Date.now() }),
      );
    } catch (err) {
      console.log(err);
    }
  },
  totalImageCount: 0,
  setTotalImageCount: (count: number) => set({ totalImageCount: count }),
}));

interface ThemeStore {
  theme: "light" | "dark";
  toggleTheme: () => void;
}

export const useThemeStore = create<ThemeStore>()((set, get) => ({
  theme: "light",
  toggleTheme: () => {
    const newTheme = get().theme === "light" ? "dark" : "light";
    set({ theme: newTheme });
    document.documentElement.classList.toggle("dark", newTheme === "dark");
  },
}));

interface DialogStore {
  isOpen: boolean;
  setIsOpen: (open: boolean) => void;
}

export const useDialogStore = create<DialogStore>()((set) => ({
  isOpen: false,
  setIsOpen: (open: boolean) => set({ isOpen: open }),
}));
