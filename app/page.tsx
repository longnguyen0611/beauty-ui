import Header from "@/components/Header";
import Hero from "@/components/Hero";
import ServicesPreview from "@/components/ServicesPreview";
import AboutPreview from "@/components/AboutPreview";
import FollowUs from "@/components/FollowUs";
import GalleryPreview from "@/components/GalleryPreview";
import Footer from "@/components/Footer";
import PromoModal from "@/components/PromoModal";

export default function Home() {
  return (
    <div className="flex-1">
      <Header active="Home" />
      <Hero />
      <ServicesPreview />
      <AboutPreview />
      <FollowUs />
      <GalleryPreview />
      <Footer />
      <PromoModal />
    </div>
  );
}
