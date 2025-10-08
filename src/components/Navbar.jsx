import NavBtn from "./NavBtn";

const Navbar = () => {
  return (
    <nav className="fixed top-0 left-0 w-full z-50 bg-[#0E0E10]/90 backdrop-blur-lg border-b border-white/10 text-white">
      <div className="max-w-7xl mx-auto flex items-center justify-between px-6 md:px-12 py-4">
        
        {/* Logo */}
        <div className="text-2xl font-extrabold tracking-wide text-[#9D84FF]">
          Real<span className="text-white">Estate</span>
        </div>

        {/* Nav Links */}
        <div className="hidden md:flex items-center gap-8 text-sm font-medium">
          <NavBtn href="/" title="Home" />
          <NavBtn href="/about" title="About Us" />
          <NavBtn href="/properties" title="Properties" />
          <NavBtn href="/services" title="Services" />
          <NavBtn href="/contact" title="Contact" />
        </div>

        {/* Call-to-action */}
        <div className="hidden md:flex">
          <a
            href="#"
            className="px-5 py-2 bg-gradient-to-r from-[#6C63FF] to-[#9D84FF] rounded-full text-sm font-semibold hover:opacity-90 transition-all duration-300 shadow-lg"
          >
            Get Started
          </a>
        </div>

        {/* Mobile Menu Icon (optional for small screens) */}
        <div className="md:hidden flex items-center">
          <button className="text-[#9D84FF] focus:outline-none">
            <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none"
              viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2}
                d="M4 6h16M4 12h16M4 18h16" />
            </svg>
          </button>
        </div>

      </div>
    </nav>
  );
};

export default Navbar;
