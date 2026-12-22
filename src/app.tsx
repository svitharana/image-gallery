import TestGallery from "./components/test-gallery";
import Header from "./sections/header-section";
import HeroSection from "./sections/hero-section";
import ImageSection from "./sections/image-section";

export default function App() {
  return (
    // <TestGallery />
    <div className="*:px-64">
      <Header />
      <HeroSection />
      <ImageSection />
    </div>
  );
}
