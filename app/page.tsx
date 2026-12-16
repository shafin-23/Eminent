import { StoreProvider } from "@/components/Store";
import CinematicIntro from "@/components/CinematicIntro";
import Nav from "@/components/Nav";
import VirtualShowroom3D from "@/components/VirtualShowroom3D";
import HeroBanner from "@/components/HeroBanner";
import BridalSpotlight from "@/components/BridalSpotlight";
import CatalogSection from "@/components/CatalogSection";
import TryTheLook from "@/components/TryTheLook";
import ReviewsAndGallery from "@/components/ReviewsAndGallery";
import ShowroomContact from "@/components/ShowroomContact";
import Footer from "@/components/Footer";
import CartDrawer from "@/components/CartDrawer";
import SearchModal from "@/components/SearchModal";
import WishlistDrawer from "@/components/WishlistDrawer";
import AccountModal from "@/components/AccountModal";
import QuickViewModal from "@/components/QuickViewModal";

/**
 * Main Storefront Entry Page assembling the 3D Cinematic Intro, 3D Virtual Showroom,
 * Editorial Banners, Bridal Dark Spotlight, Hanger Rail Catalogue, Stylist Bundles, and Modals.
 */
export default function HomePage() {
  return (
    <StoreProvider>
      <CinematicIntro />
      <Nav />
      <main>
        <VirtualShowroom3D />
        <HeroBanner />
        <BridalSpotlight />
        <CatalogSection />
        <TryTheLook />
        <ReviewsAndGallery />
        <ShowroomContact />
      </main>
      <Footer />
      <CartDrawer />
      <SearchModal />
      <WishlistDrawer />
      <AccountModal />
      <QuickViewModal />
    </StoreProvider>
  );
}
