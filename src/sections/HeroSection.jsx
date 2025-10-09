

const HeroSection = () => {
  return (
    <section className="relative bg-[#0E0E10] text-white overflow-hidden">
      <div className="max-w-7xl mx-auto flex flex-col justify-between px-6 md:px-12 py-20 gap-10">
        
        {/* Top Section: Text + Image */}
        <div className="flex flex-col md:flex-row items-center justify-between gap-10">
          {/* Left Content */}
          <div className="flex-1 space-y-8">
            <div>
              <h1 className="text-4xl md:text-6xl font-extrabold leading-tight">
                Discover Your Dream<br />Property with <span className="text-[#9D84FF]">Estatein</span>
              </h1>
              <p className="text-white/70 mt-4 max-w-lg">
                Your journey to finding the perfect property begins here. Explore our listings to find the home that matches your dreams.
              </p>
            </div>

            {/* Buttons */}
            <div className="flex flex-wrap gap-4">
              <a
                href="#"
                className="px-6 py-3 bg-[#6C63FF] hover:bg-[#7C72FF] text-white font-semibold rounded-full transition-all duration-300"
              >
                Browse Properties
              </a>
              <a
                href="#"
                className="px-6 py-3 border border-white/30 hover:bg-white/10 text-white font-semibold rounded-full transition-all duration-300"
              >
                Learn More
              </a>
            </div>
          </div>

          {/* Right Image */}
          <div className="flex-1 relative flex justify-center">
            <img
              src="/estate-hero.jpg"
              alt="Modern building"
              className="w-full md:w-[80%] object-contain drop-shadow-[0_0_40px_rgba(109,99,255,0.4)]"
            />
            {/* Decorative circle */}
            <div className="absolute top-1/2 right-4 md:right-10 transform -translate-y-1/2 bg-gradient-to-br from-[#6C63FF] to-[#9D84FF] w-20 h-20 rounded-full flex items-center justify-center text-white font-semibold shadow-lg">
              <span className="text-sm">Explore</span>
            </div>
          </div>
        </div>

        {/* Bottom Section: Stats */}
        <div className="flex flex-wrap justify-center md:justify-start gap-6 mt-12">
          <div className="bg-[#1A1A1E] px-8 py-6 rounded-xl text-center flex-1 min-w-[150px]">
            <h3 className="text-3xl font-bold text-[#9D84FF]">200+</h3>
            <p className="text-white/70 text-sm mt-2">Happy Customers</p>
          </div>
          <div className="bg-[#1A1A1E] px-8 py-6 rounded-xl text-center flex-1 min-w-[150px]">
            <h3 className="text-3xl font-bold text-[#9D84FF]">10k+</h3>
            <p className="text-white/70 text-sm mt-2">Properties for Clients</p>
          </div>
          <div className="bg-[#1A1A1E] px-8 py-6 rounded-xl text-center flex-1 min-w-[150px]">
            <h3 className="text-3xl font-bold text-[#9D84FF]">16+</h3>
            <p className="text-white/70 text-sm mt-2">Years of Experience</p>
          </div>
        </div>
      </div>


      {/* Subtle background gradient */}
      <div className="absolute inset-0 bg-gradient-to-t from-[#121212] via-transparent to-transparent pointer-events-none" />
    </section>
  );
};

export default HeroSection;
