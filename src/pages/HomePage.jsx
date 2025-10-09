import Navbar from "../components/Navbar";
import CTACardSection from "../sections/CTACardSection";
import FeaturedProperties from "../sections/FeaturedProperties";
import HeroSection from "../sections/HeroSection";

const HomePage = () => {
  return (
    <div className="homepage flex flex-col text-white scrollbar-hide">
      <Navbar />
      <HeroSection />
      <CTACardSection />
      <FeaturedProperties />
    </div>
  );
};

export default HomePage;