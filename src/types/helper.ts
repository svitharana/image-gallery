import type { GalleryImage, Grouped } from "./types";

export const groupImages = (imgs: GalleryImage[]) => {
  const result: Grouped = {};

  for (const img of imgs) {
    const [year, month] = img.key.split("_");
    if (!year || !month) continue;

    const key = `${year}-${month}`;
    (result[key] ??= []).push(img);
  }

  return result;
};

export const parseYearMonth = (yearMonth: string) => {
  const [yearStr, monthStr] = yearMonth.split("_");
  const year = Number(yearStr);
  const month = Number(monthStr);

  return year * 100 + month;
};



export const convertBytesToMB = (bytes: number) => {
  return (bytes / (1024 * 1024)).toFixed(2);
};