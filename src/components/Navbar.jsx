import { useState } from "react";
import { Link } from "react-router-dom";

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);

  const handleScroll = (e, targetId) => {
    e.preventDefault();

    const targetElement = document.getElementById(targetId);

    if (targetElement) {
      targetElement.scrollIntoView({ behavior: "smooth" });

      if (isOpen) setIsOpen(false);
    }
  };

  return (
    <nav className="fixed top-0 z-50 w-full transition-all duration-300 border-b shadow-sm bg-[#0B1121]/80 backdrop-blur-md border-gray-800/50 select-none">
      <div className="px-4 mx-auto max-w-7xl sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-20">
          <div className="flex-shrink-0">
            <a
              href="#home"
              onClick={(e) => handleScroll(e, "home")}
              className="text-2xl font-extrabold text-transparent transition-all duration-300 bg-clip-text bg-gradient-to-r from-blue-500 to-[#00C68D] hover:opacity-80"
            >
              Farid Akbar Ishaq Maulana
            </a>
          </div>

          <div className="items-center hidden space-x-8 md:flex">
            <a
              href="#home"
              onClick={(e) => handleScroll(e, "home")}
              className="font-medium text-[#94A3B8] transition-colors hover:text-[#00C68D]"
            >
              Home
            </a>
            <a
              href="#about"
              onClick={(e) => handleScroll(e, "about")}
              className="font-medium text-[#94A3B8] transition-colors hover:text-[#00C68D]"
            >
              About
            </a>
            <a
              href="#experience"
              onClick={(e) => handleScroll(e, "experience")}
              className="font-medium text-[#94A3B8] transition-colors hover:text-[#00C68D]"
            >
              Experience
            </a>
            <a
              href="#projects"
              onClick={(e) => handleScroll(e, "projects")}
              className="font-medium text-[#94A3B8] transition-colors hover:text-[#00C68D]"
            >
              Projects
            </a>
            <a
              href="#contact"
              onClick={(e) => handleScroll(e, "contact")}
              className="font-medium text-[#94A3B8] transition-colors hover:text-[#00C68D]"
            >
              Contact
            </a>
          </div>

          {/* Mobile Menu Button (Hamburger) */}
          <div className="flex items-center md:hidden">
            <button
              onClick={() => setIsOpen(!isOpen)}
              className="text-[#94A3B8] transition-colors hover:text-[#00C68D] focus:outline-none"
            >
              <svg
                className="w-7 h-7"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
              >
                {isOpen ? (
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M6 18L18 6M6 6l12 12"
                  />
                ) : (
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M4 6h16M4 12h16M4 18h16"
                  />
                )}
              </svg>
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu Dropdown */}
      {isOpen && (
        <div className="border-b md:hidden bg-[#0B1121]/95 backdrop-blur-md border-gray-800/50">
          <div className="px-4 pt-2 pb-4 space-y-2 sm:px-3">
            <a
              href="#home"
              onClick={(e) => handleScroll(e, "home")}
              className="block px-3 py-2 font-medium text-[#94A3B8] rounded-md hover:text-[#00C68D] hover:bg-[#1E293B]/50"
            >
              Home
            </a>
            <a
              href="#about"
              onClick={(e) => handleScroll(e, "about")}
              className="block px-3 py-2 font-medium text-[#94A3B8] rounded-md hover:text-[#00C68D] hover:bg-[#1E293B]/50"
            >
              About
            </a>
            <a
              href="#experience"
              onClick={(e) => handleScroll(e, "experience")}
              className="block px-3 py-2 font-medium text-[#94A3B8] rounded-md hover:text-[#00C68D] hover:bg-[#1E293B]/50"
            >
              Experience
            </a>
            <a
              href="#projects"
              onClick={(e) => handleScroll(e, "projects")}
              className="block px-3 py-2 font-medium text-[#94A3B8] rounded-md hover:text-[#00C68D] hover:bg-[#1E293B]/50"
            >
              Projects
            </a>
            <a
              href="#contact"
              onClick={(e) => handleScroll(e, "contact")}
              className="block px-3 py-2 font-medium text-[#94A3B8] rounded-md hover:text-[#00C68D] hover:bg-[#1E293B]/50"
            >
              Contact
            </a>
          </div>
        </div>
      )}
    </nav>
  );
};

export default Navbar;
