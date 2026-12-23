import { useEffect, useState } from "react";
import SectionTemplate from "../components/templates/section-template";
import type { GalleryImage } from "../types/types";
import { useImagesStore } from "../stores/stores";

type Grouped = Record<string, GalleryImage[]>;

function groupImages(imgs: GalleryImage[]) {
  const result: Grouped = {};

  for (const img of imgs) {
    const [year, month] = img.key.split("_");
    if (!year || !month) continue;

    const key = `${year}-${month}`;
    (result[key] ??= []).push(img);
  }

  return result;
}

function parseYearMonth(yearMonth: string) {
  const [yearStr, monthStr] = yearMonth.split("_");
  const year = Number(yearStr);
  const month = Number(monthStr);

  return year * 100 + month;
}

export default function ImageSection() {
  const [images, setImages] = useState<Grouped>();
  const { setTotalImageCount } = useImagesStore();
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  async function fetchImages() {
    setLoading(true);
    setError(null);

    try {
      const res = await fetch("/api/images");
      const data = await res.json();
      if (!res.ok) {
        throw new Error(data.error || `Request failed (${res.status})`);
      }

      const sorted = data.images.sort(
        (a: GalleryImage, b: GalleryImage) =>
          parseYearMonth(b.key) - parseYearMonth(a.key),
      );

      const grouped = groupImages(sorted);

      setImages(grouped);
      setTotalImageCount(data.images.length);
    } catch (err) {
      setError(err instanceof Error ? err.message : "Failed to load images");
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    fetchImages();
  }, []);

  return (
    <div>
      {Object.entries(images ?? {}).map(([yearMonth, imgs], i) => (
        <SectionTemplate key={i} yearMonth={yearMonth} images={imgs} />
      ))}
    </div>
  );
}
