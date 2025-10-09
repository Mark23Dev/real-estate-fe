import { FaBath, FaBed, FaRegBuilding } from "react-icons/fa";

const PropertyCard = () => {
  return (
    <div className="border border-white/10 rounded-md overflow-hidden shadow-md w-64 p-3 flex flex-col gap-3">
      <img
        src="/appartment1.jpg"
        alt="Seaside Serenity Villa"
        className="w-full h-40 object-cover rounded-sm"
      />

      <div className="flex flex-col gap-2">
        <div>
          <h1 className="text-white font-bold text-md">Seaside Serenity Villa</h1>
          <p className="text-[14px] text-gray-300">
            A stunning 4-bedroom, 3-bathroom villa in a peaceful suburban neighborhood.
          </p>
        </div>

        <div className="flex flex-wrap gap-2">
          <button className="py-1 px-3 flex items-center gap-2 text-[12px] bg-white/10 text-white rounded-full">
            <FaBed /> <span>4 Bedroom</span>
          </button>

          <button className="py-1 px-3 flex items-center gap-2 text-[12px] bg-white/10 text-white rounded-full">
            <FaBath /> <span>3 Bathroom</span>
          </button>

          <button className="py-1 px-3 flex items-center gap-2 text-[12px] bg-white/10 text-white rounded-full">
            <FaRegBuilding /> <span>Villa</span>
          </button>
        </div>

        <div className="flex gap-6">
          <div className="flex flex-col">
            <span className="text-[12px]">Price</span>
            <span className="text-white">$550,000</span>
          </div>
          <button className="px-3 py-2 items-center bg-[#6C63FF] hover:bg-[#7C72FF] text-white text-[12px] rounded-sm transition-all duration-300">
          <a href="#">Browse Properties</a>
          </button>
        </div>
      </div>
    </div>
  );
};

export default PropertyCard;
