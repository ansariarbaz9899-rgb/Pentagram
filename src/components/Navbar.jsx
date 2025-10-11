import { useState, useEffect } from "react";
import { Link, useNavigate, useLocation } from "react-router-dom";
import { Menu, X } from "lucide-react"; // hamburger + close icons

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);
  const navigate = useNavigate();
  const location = useLocation();

  // 🔹 Handle global scroll on route change (for Price Calculator)
  useEffect(() => {
    if (location.state?.scrollTo === "price-calculator") {
      const timer = setTimeout(() => {
        const section = document.getElementById("price-calculator");
        if (section) {
          const offset = 80;
          const top = section.getBoundingClientRect().top + window.scrollY - offset;
          window.scrollTo({ top, behavior: "smooth" });
        }
      }, 500); // wait for home to render
      return () => clearTimeout(timer);
    }
  }, [location]);

  const handleReferClick = () => {
    if (window.location.pathname === "/offerings") {
      const section = document.getElementById("refer-friend");
      if (section) section.scrollIntoView({ behavior: "smooth" });
    } else {
      navigate("/offerings", { state: { scrollToRefer: true } });
    }
  };

  return (
    <>
      {/* Top Navbar */}
      <nav className="bg-[#fbf8f9] sticky top-0 z-40 px-6 md:px-12 py-4">
        <div className="flex justify-between items-center">
          {/* Left Nav */}
          <ul className="hidden md:flex gap-6">
            <li>
              <Link to="/how-it-works" className="hover:text-pink-500">
                How It Works
              </Link>
            </li>
            <li>
              <Link
                to="/design-ideas"
                className="text-black hover:text-blue-500 px-3 py-2 rounded transition"
              >
                Design Ideas
              </Link>
            </li>
            <li>
              <Link
                to="/service"
                className="text-black hover:text-blue-500 px-3 py-2 rounded transition"
              >
                Services
              </Link>
            </li>
            <li>
              <Link
                to="/projects"
                className="text-black hover:text-blue-500 px-3 py-2 rounded transition"
              >
                Projects
              </Link>
            </li>
            <li>
              <Link
                to="/about"
                className="bg-[#ffe9f0] text-black px-3 py-2 rounded-md border-gray-100"
              >
                About Us
              </Link>
            </li>
          </ul>

          {/* Right Nav */}
          <ul className="hidden md:flex gap-3">
            <li>
              <a
                href="#"
                className="text-black px-3 py-2 flex items-center gap-1 hover:bg-gray-100 transition"
              >
                Consultation
              </a>
            </li>
            <li>
              <a
                href="#testimonials"
                className="text-black px-3 py-2 pl-1 flex items-center gap-1 hover:bg-gray-100 transition"
              >
                Testimonials
              </a>
            </li>
          </ul>

          {/* Mobile Hamburger */}
          <button
            className="md:hidden text-black"
            onClick={() => setIsOpen(!isOpen)}
          >
            {isOpen ? <X size={28} /> : <Menu size={28} />}
          </button>
        </div>

        {/* Mobile Menu */}
        {isOpen && (
          <div className="md:hidden mt-4 space-y-4">
            <ul className="flex flex-col gap-3">
              <li>
                <Link
                  to="/how-it-works"
                  className="hover:text-pink-500 block"
                  onClick={() => setIsOpen(false)}
                >
                  How It Works
                </Link>
              </li>
              <li>
                <Link
                  to="/design-ideas"
                  className="hover:text-blue-500 block"
                  onClick={() => setIsOpen(false)}
                >
                  Design Ideas
                </Link>
              </li>
              <li>
                <Link
                  to="/service"
                  className="hover:text-blue-500 block"
                  onClick={() => setIsOpen(false)}
                >
                  Services
                </Link>
              </li>
              <li>
                <Link
                  to="/projects"
                  className="hover:text-blue-500 block"
                  onClick={() => setIsOpen(false)}
                >
                  Projects
                </Link>
              </li>
              <li>
                <Link
                  to="/about"
                  className="bg-[#ffe9f0] px-3 py-2 rounded-md block"
                  onClick={() => setIsOpen(false)}
                >
                  About Us
                </Link>
              </li>
            </ul>
            <div className="flex flex-col gap-3 border-t pt-3">
              <a
                href="#"
                className="px-3 py-2 hover:bg-gray-100 block"
                onClick={() => setIsOpen(false)}
              >
                Consultation
              </a>
              <a
                href="#testimonials"
                className="px-3 py-2 hover:bg-gray-100 block"
                onClick={() => setIsOpen(false)}
              >
                Testimonials
              </a>
            </div>
          </div>
        )}
      </nav>

      <div className="w-full border-b border-pink-100"></div>

      {/* Secondary Options Bar */}
      <nav>
        <div className="bg-white px-6 py-2 flex flex-wrap justify-center items-center gap-2 md:gap-4">
          <span
            className="bg-[#f5c7d1] cursor-pointer px-3 py-1 hover:bg-gray-100 rounded-full transition"
            onClick={() => {
              if (window.location.pathname === "/offerings") {
                const section = document.getElementById("refer-friend");
                if (section) section.scrollIntoView({ behavior: "smooth" });
              } else {
                navigate("/offerings", { state: { scrollToRefer: true } });
              }
            }}
          >
            Refer a Friend
          </span>

          <span
            className="bg-[#f5c7d1] cursor-pointer px-3 py-1 hover:bg-gray-100 rounded-full transition"
            onClick={() => {
              const section = document.getElementById("price-calculator");
              if (section) {
                const offset = 80;
                const top = section.getBoundingClientRect().top + window.scrollY - offset;
                window.scrollTo({ top, behavior: "smooth" });
              } else {
                navigate("/", { state: { scrollTo: "price-calculator" } });
              }
            }}
          >
            Price Calculator
          </span>

          <Link
            to="/modular-journey"
            className="bg-[#f5c7d1] cursor-pointer px-3 py-1 hover:bg-gray-100 rounded-full transition"
          >
            Modular Journey
          </Link>

          <span
            className="bg-[#f5c7d1] cursor-pointer px-3 py-1 hover:bg-gray-100 rounded-full transition"
            onClick={handleReferClick}
          >
            Refer a Friend
          </span>

          <Link
            to="/magazine"
            className="bg-[#f5c7d1] cursor-pointer px-3 py-1 hover:bg-gray-100 rounded-full transition"
          >
            Magazine
          </Link>
        </div>
      </nav>

      <div className="w-full border-b-2 border-pink-100"></div>
    </>
  );
};

export default Navbar;
