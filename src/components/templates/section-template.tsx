import { useMemo } from "react";

interface Photo {
  id: string;
  src: string;
}

const imageModules = import.meta.glob<string>("../../images/*.jpg", {
  eager: true,
  import: "default",
});

export default function SectionTemplate() {
  const photos = useMemo<Photo[]>(() => {
    return Object.entries(imageModules)
      .sort(([a], [b]) => a.localeCompare(b))
      .map(([path, src]) => {
        return {
          id: path,
          src,
        };
      });
  }, []);
  return (
    <div className="border-t-2 border-border py-8">
      <div className="flex items-center">
        <h1 className="font-serif text-3xl">December 2026</h1>
        <p className="bg-card text-secondary rounded-full px-2.5 py-1 text-sm ml-8">
          6 photos
        </p>
      </div>
      <div className="columns-4 gap-2  mt-8">
        {photos.map((photo, i) => (
          <figure key={photo.id} className="mb-2 overflow-hidden rounded-xl"
        >
            <img src={photo.src} loading="lazy" className="h-auto w-full rounded-xl transition duration-500 hover:scale-[1.2]" />
          </figure>
        ))}
      </div>
    </div>
  );
}
