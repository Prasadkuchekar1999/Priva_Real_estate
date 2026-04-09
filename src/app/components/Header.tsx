import { Link, useLocation } from "react-router";
import { useState } from "react";
import { Menu, X } from "lucide-react";

export function Header() {
  const location = useLocation();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const isActive = (path: string) => {
    if (path === "/") {
      return location.pathname === "/";
    }
    return location.pathname.startsWith(path);
  };

  return (
    <header className="sticky top-0 z-50 bg-white border-b border-gray-200 h-[70px]">
      <div className="max-w-[1400px] mx-auto px-6 h-full flex items-center justify-between">
        <Link to="/" className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-full bg-[#1A3C5E] flex items-center justify-center">
            <span className="text-white font-bold text-lg">RE</span>
          </div>
          <span className="font-bold text-xl text-[#1A3C5E]" style={{ fontFamily: 'var(--font-heading)' }}>
            Real Estate Co.
          </span>
        </Link>

        <nav className="hidden md:flex items-center gap-8">
          <Link
            to="/"
            className={`text-[15px] font-medium transition-colors ${
              isActive("/") ? "text-[#C9A84C]" : "text-[#2D2D2D] hover:text-[#C9A84C]"
            }`}
          >
            Home
          </Link>
          <Link
            to="/about"
            className={`text-[15px] font-medium transition-colors ${
              isActive("/about") ? "text-[#C9A84C]" : "text-[#2D2D2D] hover:text-[#C9A84C]"
            }`}
          >
            About Us
          </Link>
          <Link
            to="/services"
            className={`text-[15px] font-medium transition-colors ${
              isActive("/services") ? "text-[#C9A84C]" : "text-[#2D2D2D] hover:text-[#C9A84C]"
            }`}
          >
            Services
          </Link>
          <Link
            to="/contact"
            className={`text-[15px] font-medium transition-colors ${
              isActive("/contact") ? "text-[#C9A84C]" : "text-[#2D2D2D] hover:text-[#C9A84C]"
            }`}
          >
            Contact Us
          </Link>
        </nav>

        <Link
          to="/contact"
          className="hidden md:block px-6 py-2.5 bg-[#C9A84C] text-white font-medium rounded-md hover:bg-[#B89840] transition-colors"
        >
          Get In Touch
        </Link>

        <button
          className="md:hidden p-2"
          onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          aria-label="Toggle menu"
        >
          {mobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
        </button>
      </div>

      {mobileMenuOpen && (
        <div className="md:hidden bg-white border-t border-gray-200">
          <nav className="flex flex-col p-6 gap-4">
            <Link
              to="/"
              onClick={() => setMobileMenuOpen(false)}
              className={`text-[15px] font-medium ${
                isActive("/") ? "text-[#C9A84C]" : "text-[#2D2D2D]"
              }`}
            >
              Home
            </Link>
            <Link
              to="/about"
              onClick={() => setMobileMenuOpen(false)}
              className={`text-[15px] font-medium ${
                isActive("/about") ? "text-[#C9A84C]" : "text-[#2D2D2D]"
              }`}
            >
              About Us
            </Link>
            <Link
              to="/services"
              onClick={() => setMobileMenuOpen(false)}
              className={`text-[15px] font-medium ${
                isActive("/services") ? "text-[#C9A84C]" : "text-[#2D2D2D]"
              }`}
            >
              Services
            </Link>
            <Link
              to="/contact"
              onClick={() => setMobileMenuOpen(false)}
              className={`text-[15px] font-medium ${
                isActive("/contact") ? "text-[#C9A84C]" : "text-[#2D2D2D]"
              }`}
            >
              Contact Us
            </Link>
            <Link
              to="/contact"
              onClick={() => setMobileMenuOpen(false)}
              className="px-6 py-2.5 bg-[#C9A84C] text-white font-medium rounded-md text-center"
            >
              Get In Touch
            </Link>
          </nav>
        </div>
      )}
    </header>
  );
}
