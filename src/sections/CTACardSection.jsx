import { FaBuilding, FaHouse, FaRegSun, FaUnlock } from "react-icons/fa6";
import CTACard from "../components/CTACard";

const CTACardSection = () => {
  return (
    <div className="flex flex-wrap justify-between cta-cards md:p-4 bg-black/95 border-8 border-[#1A1A1E]">
      <CTACard Icon={FaHouse} content="Find your dream home" />
      <CTACard Icon={FaUnlock} content="Unlock property value" />
      <CTACard Icon={FaBuilding} content="Effortless property management" />
      <CTACard Icon={FaRegSun} content="Smart Investments. Informed decisions" />
    </div>
  )
}

export default CTACardSection;