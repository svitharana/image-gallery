import { useThemeStore } from "@/stores/stores";
import { Button } from "./ui/button";
import { Moon, Sun } from "lucide-react";

export default function FloatingThemeButton() {
  const { theme, toggleTheme } = useThemeStore();

  return (
    <div className="fixed bottom-4 right-4 md:bottom-8 md:right-16 z-50">
      <Button
        variant={"ghost"}
        className={
          "border h-12 w-12 md:h-16 md:w-16 border-secondary/20 text-secondary bg-white rounded-full dark:bg-black hover:text-secondary hover:bg-card duration-300 transition-all hover:scale-105"
        }
        onClick={toggleTheme}
      >
        {theme === "light" ? (
          <Moon className="size-6 md:size-8" strokeWidth={2} />
        ) : (
          <Sun className="size-6 md:size-8" strokeWidth={2} />
        )}
      </Button>
    </div>
  );
}
