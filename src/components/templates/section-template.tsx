import type { GalleryImage } from "../../types/types";

interface Props {
  yearMonth: string;
  images: GalleryImage[];
}

const MONTHS = [
  "January",
  "February",
  "March",
  "April",
  "May",
  "June",
  "July",
  "August",
  "September",
  "October",
  "November",
  "December",
];

export default function SectionTemplate({ yearMonth, images }: Props) {
  const [year, month] = yearMonth.split("-");
  return (
    <div className="border-t-2 border-border py-8">
      <div className="flex items-center">
        <h1 className="font-serif text-3xl">
          {MONTHS[Number(month)]} {year}
        </h1>
        <p className="bg-card text-secondary rounded-full px-2.5 py-1 text-sm ml-8">
          {images.length} photos
        </p>
      </div>
      <div className="columns-4 gap-2  mt-8">
        {images.map((img, i) => (
          <figure key={i} className="mb-2 overflow-hidden rounded-xl">
            <img
              src={img.url}
              loading="lazy"
              className="h-auto w-full rounded-xl transition duration-500 hover:scale-[1.2]"
            />
          </figure>
        ))}
      </div>
    </div>
  );
}
