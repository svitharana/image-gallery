import { useImagesStore } from "../stores/stores";

export default function HeroSection() {
  const { totalImageCount } = useImagesStore();
  return (
    <div className="flex flex-row gap-2 py-4 items-center justify-between bg-canvas">
      <div>
        <h1 className="text-secondary text-xs font-bold tracking-widest">
          <span className="text-accent text-xl">•</span> PHOTO ARCHIVE
        </h1>
        <h1 className="text-3xl py-2 font-serif md:text-4xl lg:text-6xl  lg:py-4">
          Photo Timeline
        </h1>
        <p className="text-secondary">A quiet place for moments</p>
      </div>
      <div className="flex flex-col sm:items-end">
        <h1 className="text-xs md:text-md  lg:text-lg font-bold">
          {totalImageCount} photos
        </h1>
      </div>
    </div>
  );
}
