import Hero from "./Hero";
import Features from "./Features";
import Statistics from "./Statistics";
import LatestNotices from "./LatestNotices";
import TopTeachers from "./TopTeachers";
import GalleryPreview from "./GalleryPreview";
import ContactBanner from "./ContactBanner";

export default function Home() {
  return (
    <div>
      <Hero />
      <Features />
      <TopTeachers />
      <Statistics />
      <LatestNotices />
      <GalleryPreview />
      <ContactBanner />
    </div>
  );
}
