import { useImagesStore } from "../stores/stores";

export default function HeroSection() {
  const { totalImageCount } = useImagesStore();
  return (
    <div className="flex justify-between justify-basline items-end py-4">
      <div>
        <h1 className="text-secondary text-xs font-bold tracking-widest">
          <span className="text-accent text-xl">•</span> PHOTO ARCHIVE
        </h1>
        <h1 className="text-6xl font-serif">Photo Timeline</h1>
        <p className="text-secondary">A quiet place for moments</p>
      </div>
      <div className="flex flex-col items-end">
        <h1 className="font-bold">{totalImageCount} photos</h1>
      </div>
    </div>
  );
}
