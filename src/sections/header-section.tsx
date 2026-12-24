import { Image, Moon } from "lucide-react";
import { useThemeStore } from "../stores/stores";

export default function Header() {
  const { theme, toggleTheme } = useThemeStore();
  return (
    <nav className="sticky top-0 z-10 drop-shadow-lg flex justify-between items-center py-4 bg-header/96">
      <div className="flex items-center">
        <Image
          className="bg-card text-secondary p-2 rounded-lg drop-shadow-md"
          size={48}
          strokeWidth={1.75}
        />
        <h1 className="text-6xl font-cursive ml-4">Memories</h1>
      </div>
      <Moon
        className="border border-secondary bg-white rounded-full p-1"
        size={32}
        strokeWidth={1.5}
        onClick={toggleTheme}
      />
    </nav>
  );
}
