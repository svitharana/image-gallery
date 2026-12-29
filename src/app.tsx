import FileUploader from "./components/floating-file-uploader";
import FloatingThemeButton from "./components/floating-theme-button";
import Header from "./sections/header-section";
import HeroSection from "./sections/hero-section";
import ImageSection from "./sections/image-section";

export default function App() {
  return (
    <>
      <div className="*:px-4 sm:*:px-8 lg:*:px-32 xl:*:px-64">
        <Header />
        <HeroSection />
        <ImageSection />
      </div>
      <FloatingThemeButton />
      <FileUploader />
    </>
  );
}
