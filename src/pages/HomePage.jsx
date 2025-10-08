import Navbar from "../components/Navbar";
import HeroSection from "../sections/HeroSection";

const HomePage = () => {
  return (
    <div className="homepage flex flex-col text-white">
      <Navbar />
      <HeroSection />
    </div>
  );
};

export default HomePage;