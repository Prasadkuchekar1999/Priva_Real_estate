import { Link } from "react-router";
import { Facebook, Instagram, Linkedin, Twitter, Mail, Phone, MapPin } from "lucide-react";

export function Footer() {
  return (
    <footer className="bg-[#1A3C5E] text-white">
      <div className="max-w-[1400px] mx-auto px-6 py-16">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-12 mb-12">
          <div>
            <div className="flex items-center gap-3 mb-4">
              <div className="w-10 h-10 rounded-full bg-[#C9A84C] flex items-center justify-center">
                <span className="text-[#1A3C5E] font-bold text-lg">RE</span>
              </div>
              <span className="font-bold text-xl" style={{ fontFamily: 'var(--font-heading)' }}>
                Real Estate Co.
              </span>
            </div>
            <p className="text-gray-300 text-sm leading-relaxed">
              Building Trust, Delivering Excellence Since 2005
            </p>
          </div>

          <div>
            <h4 className="font-semibold mb-4">Quick Links</h4>
            <nav className="flex flex-col gap-3">
              <Link to="/" className="text-gray-300 hover:text-[#C9A84C] transition-colors text-sm">
                Home
              </Link>
              <Link to="/about" className="text-gray-300 hover:text-[#C9A84C] transition-colors text-sm">
                About Us
              </Link>
              <Link to="/services" className="text-gray-300 hover:text-[#C9A84C] transition-colors text-sm">
                Services
              </Link>
              <Link to="/contact" className="text-gray-300 hover:text-[#C9A84C] transition-colors text-sm">
                Contact Us
              </Link>
            </nav>
          </div>

          <div>
            <h4 className="font-semibold mb-4">Contact Details</h4>
            <div className="flex flex-col gap-3 text-sm">
              <div className="flex items-start gap-3 text-gray-300">
                <Phone size={16} className="mt-0.5 flex-shrink-0" />
                <span>+91 98765 43210</span>
              </div>
              <div className="flex items-start gap-3 text-gray-300">
                <Mail size={16} className="mt-0.5 flex-shrink-0" />
                <span>info@realestate.com</span>
              </div>
              <div className="flex items-start gap-3 text-gray-300">
                <MapPin size={16} className="mt-0.5 flex-shrink-0" />
                <span>12th Floor, Prestige Tower, BKC, Mumbai – 400051</span>
              </div>
            </div>
          </div>
        </div>

        <div className="flex flex-col md:flex-row items-center justify-between gap-6 pt-8 border-t border-[#2A4C6E]">
          <p className="text-gray-300 text-sm">
            © 2026 Real Estate Co. All rights reserved.
          </p>
          <div className="flex items-center gap-4">
            <a
              href="#"
              className="w-9 h-9 rounded-full bg-[#2A4C6E] hover:bg-[#C9A84C] flex items-center justify-center transition-colors"
              aria-label="Facebook"
            >
              <Facebook size={18} />
            </a>
            <a
              href="#"
              className="w-9 h-9 rounded-full bg-[#2A4C6E] hover:bg-[#C9A84C] flex items-center justify-center transition-colors"
              aria-label="Instagram"
            >
              <Instagram size={18} />
            </a>
            <a
              href="#"
              className="w-9 h-9 rounded-full bg-[#2A4C6E] hover:bg-[#C9A84C] flex items-center justify-center transition-colors"
              aria-label="LinkedIn"
            >
              <Linkedin size={18} />
            </a>
            <a
              href="#"
              className="w-9 h-9 rounded-full bg-[#2A4C6E] hover:bg-[#C9A84C] flex items-center justify-center transition-colors"
              aria-label="Twitter"
            >
              <Twitter size={18} />
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
