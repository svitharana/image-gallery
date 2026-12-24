import { Ghost, Image, Moon, Sun } from "lucide-react";
import { useThemeStore } from "../stores/stores";
import { Button } from "@/components/ui/button";

export default function Header() {
  const { theme, toggleTheme } = useThemeStore();
  return (
    <nav className="sticky top-0 z-10 drop-shadow-lg flex justify-between items-center py-4 bg-header/96">
      <div className="flex items-center">
        <Image
          className="bg-card text-secondary p-2 rounded-lg drop-shadow"
          size={48}
          strokeWidth={1.75}
        />
        <h1 className="text-6xl font-heading text-black ml-4 dark:text-white ">
          Memories
        </h1>
      </div>
      <Button
        variant={"ghost"}
        className={
          "border-2 py-2 px-2 border-secondary bg-white rounded-full dark:bg-black"
        }
        onClick={toggleTheme}
      >
        {theme === "light" ? (
          <Moon size={32} strokeWidth={2} />
        ) : (
          <Sun size={32} strokeWidth={2} />
        )}
      </Button>
    </nav>
  );
}
