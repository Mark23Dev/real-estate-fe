import PropertyCard from "../components/PropertyCard";
import properties from "../db/properties"


const FeaturedProperties = () => {
  return (
    <div className="bg-black/95 text-white/70 p-18 min-w-0">
      <div className="min-w-0">
        <h1 className="text-2xl font-bold text-white">Featured Properties</h1>
        <div className="flex flex-1 items-center justify-between gap-10">
          <span>Discover our handpicked selection of stunning homes and premium listings that redefine comfort, elegance, and modern living.</span>
          <button className="bg-[#1A1A1E] text-white/50 py-1 px-2 rounded-sm">View All Properties</button>
        </div>
      </div>
      <div className="flex flex-wrap lg:py-4 md:py-2 gap-4 min-w-0">
        {properties.map(property=>{
          const { title, description, utilities, price, img } = property;
          return <PropertyCard title={title} desc={description} utils={utilities} price={price} img={img} />
        }
          
        )}
      </div>
      <div className=""></div>
    </div>
  )
}

export default FeaturedProperties;