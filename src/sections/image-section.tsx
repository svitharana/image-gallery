import { useEffect, useState } from "react";
import SectionTemplate from "../components/templates/section-template";
import type { GalleryImage, Grouped } from "../types/types";
import { useImagesStore } from "../stores/stores";
import { groupImages, parseYearMonth } from "../types/helper";

export default function ImageSection() {
  const [groupedImages, setGroupedImages] = useState<Grouped>();

  const { images, getImages, setTotalImageCount } = useImagesStore();

  useEffect(() => {
    getImages();
  }, []);

  useEffect(() => {
    setTotalImageCount(images.length);

    const sorted = [...images].sort(
      (a: GalleryImage, b: GalleryImage) =>
        parseYearMonth(b.key) - parseYearMonth(a.key),
    );

    setGroupedImages(groupImages(sorted));
  }, [images]);

  return (
    <div className="bg-canvas">
      {Object.entries(groupedImages ?? {}).map(([yearMonth, imgs], i) => (
        <SectionTemplate key={i} yearMonth={yearMonth} images={imgs} />
      ))}
    </div>
  );
}
