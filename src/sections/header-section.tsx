import { Image, Moon } from "lucide-react";

export default function Header() {
  return (
    <nav className="flex justify-between items-center py-4 bg-header">
      <div className="flex items-center">
        <Image className="bg-card text-secondary p-1 rounded-md" size={36} />
        <h1 className="text-xl ml-2">Gallery</h1>
      </div>
      <Moon
        className="border border-secondary bg-white rounded-full p-1"
        size={32}
        strokeWidth={1.5}
      />
    </nav>
  );
}
