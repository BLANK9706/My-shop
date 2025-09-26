import { useState, useRef } from "react";
import { Menu, X } from "lucide-react";

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const navRef = useRef(null);

  const scrollToId = (id) => {
    setIsOpen(false); // Close mobile menu
    const el = document.getElementById(id);
    if (!el) return;

    const navHeight = navRef.current?.offsetHeight ?? 0;
    const yOffset = -navHeight - 8; // Offset for header height + spacing

    // Use getBoundingClientRect for reliable position
    const y = el.getBoundingClientRect().top + window.pageYOffset + yOffset;

    window.scrollTo({ top: y, behavior: "smooth" });
  };

  return (
    <nav
      ref={navRef}
      className="fixed left-0 top-0 z-50 w-full bg-neutral-900 text-white shadow-md"
    >
      <div className="mx-auto flex h-20 max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
        {/* <div className="w-full text-center text-xl font-bold md:w-auto md:text-left">
          MySite
        </div> */}
        <button
          onClick={() => scrollToId("home")}
          className="w-full text-center text-xl font-bold transition hover:text-gray-300 md:w-auto md:text-left"
        >
          MyShop
        </button>

        {/* Desktop Navigation */}
        <ul className="hidden space-x-12 text-sm font-medium md:flex md:text-base">
          <li>
            <button
              onClick={() => scrollToId("about")}
              className="hover:text-gray-300"
            >
              About
            </button>
          </li>
          <li>
            <button
              onClick={() => scrollToId("services")}
              className="hover:text-gray-300"
            >
              Services
            </button>
          </li>
          <li>
            <button
              onClick={() => scrollToId("contact")}
              className="hover:text-gray-300"
            >
              Contact
            </button>
          </li>
        </ul>

        {/* Mobile Menu Button */}
        <button
          className="absolute right-4 md:hidden"
          onClick={() => setIsOpen(!isOpen)}
        >
          {isOpen ? <X size={28} /> : <Menu size={28} />}
        </button>
      </div>

      {/* Mobile Navigation Menu */}
      {isOpen && (
        <div className="space-y-3 bg-neutral-800 px-6 py-4 text-center md:hidden">
          <button
            onClick={() => scrollToId("home")}
            className="block w-full py-2 hover:text-gray-300"
          >
            Home
          </button>
          <button
            onClick={() => scrollToId("about")}
            className="block w-full py-2 hover:text-gray-300"
          >
            About
          </button>
          <button
            onClick={() => scrollToId("services")}
            className="block w-full py-2 hover:text-gray-300"
          >
            Services
          </button>
          <button
            onClick={() => scrollToId("contact")}
            className="block w-full py-2 hover:text-gray-300"
          >
            Contact
          </button>
        </div>
      )}
    </nav>
  );
}
