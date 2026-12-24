import { Image, Moon, RefreshCcw, Sun, Upload } from "lucide-react";
import { useImagesStore, useThemeStore } from "../stores/stores";
import { Button } from "@/components/ui/button";

export default function Header() {
  const { theme, toggleTheme } = useThemeStore();
  const { getImages } = useImagesStore();
  return (
    <nav className="sticky top-0 z-10 drop-shadow-lg flex justify-between items-center py-4 bg-header/96">
      <div className="flex items-center">
        <Image
          className="bg-card text-secondary p-2 rounded-lg drop-shadow"
          size={48}
          strokeWidth={1.75}
        />
        <h1 className="text-5xl md:text-6xl font-heading text-black ml-4 dark:text-white ">
          Memories
        </h1>
      </div>
      <div className="flex gap-2 items-center">
        <Button
          className="border py-2 px-4 border-secondary/20 bg-card rounded-full"
          variant={"ghost"}
          onClick={() => getImages(true)}
        >
          <Upload size={24} className="dark:text-accent" />
          <span className="hidden text-xs md:block">Upload</span>
        </Button>
        <Button
          className="border py-2 px-4 border-secondary/20 bg-white rounded-full dark:bg-black"
          variant={"ghost"}
          onClick={() => getImages(true)}
        >
          <RefreshCcw size={24} />
          <span className="hidden text-xs md:block">Refresh</span>
        </Button>
        <Button
          variant={"ghost"}
          className={
            "border py-2 px-2 border-secondary/20 bg-white rounded-full dark:bg-black"
          }
          onClick={toggleTheme}
        >
          {theme === "light" ? (
            <Moon size={32} strokeWidth={2} />
          ) : (
            <Sun size={32} strokeWidth={2} />
          )}
        </Button>
      </div>
    </nav>
  );
}
