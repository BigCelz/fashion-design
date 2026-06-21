import { Menu, X } from "lucide-react";
import { useState } from "react";
import { Link, useLocation } from "react-router-dom";

const links = [
  { label: "Home", to: "/" },
  { label: "Collection", to: "/collection" },
  { label: "Services", to: "/services" },
  { label: "About", to: "/about" },
  { label: "Contact", to: "/contact" },
];

export default function Navbar() {
  const { pathname } = useLocation();
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <>
      <header className="fixed top-0 left-0 right-0 z-50 bg-[#0a0a08] border-b border-white/10">
        <nav className="flex items-center justify-between px-8 max-w-7xl mx-auto md:px-12 h-20">
          {/* Logo */}
          <Link
            to="/"
            className="font-['Public_Sans'] text-yellow-500 text-[18px] font-light tracking-[0.15em] uppercase whitespace-nowrap  z-50"
          >
            Joey Sticthes
          </Link>

          {/* Desktop Links */}
          <ul className="hidden md:flex space-x-7 list-none m-0 p-0">
            {links.map(({ label, to }) => (
              <li key={to}>
                <Link
                  to={to}
                  className={`relative font-['Public_Sans'] text-[14px] tracking-[0.22em] uppercase  transition-colors duration-300
                    after:absolute after:left-0 after:bottom-0 after:h-[0.5px] after:bg-yellow-500
                    after:transition-all after:duration-300
                    ${
                      pathname === to
                        ? "text-yellow-500 after:w-full"
                        : "text-white/50 hover:text-yellow-500 after:w-0 hover:after:w-full"
                    }`}
                >
                  {label}
                </Link>
              </li>
            ))}
          </ul>

          {/* Hamburger — mobile only */}
          <button
            onClick={() => setMenuOpen((prev) => !prev)}
            className="md:hidden z-50 relative cursor-pointer"
            aria-label="Toggle menu"
          >
            {menuOpen ? (
              <X size={24} color="#f5f0e8" />
            ) : (
              <Menu size={24} color="#f5f0e8" />
            )}
          </button>
        </nav>
      </header>

      {/* Mobile Drawer */}
      {menuOpen && (
        <>
          {/* Backdrop */}
          <div
            onClick={() => setMenuOpen(false)}
            className="fixed inset-0 z-30 bg-black/60 md:hidden backdrop-blur-sm"
          />

          {/* Drawer */}
          <div className="fixed top-0 left-0 h-full w-[75vw] max-w-[320px] z-40 bg-[#0a0a08] border-r border-white/10 flex flex-col px-10 pt-32 pb-12 md:hidden">
            {/* Links */}
            <ul className="flex flex-col gap-8 list-none m-0 p-0">
              {links.map(({ label, to }) => (
                <li key={to}>
                  <Link
                    to={to}
                    onClick={() => setMenuOpen(false)}
                    className={`text-[18px] font-light tracking-wide transition-colors duration-300
                     ${pathname === to ? "text-yellow-500" : "text-white/70 hover:text-yellow-500"}`}
                  >
                    {label}
                  </Link>
                </li>
              ))}
            </ul>

            {/* Bottom accent */}
            <div className="mt-auto">
              <div className="w-8 h-[0.5px] bg-yellow-500 mb-4" />
              <p className="text-[10px] tracking-[0.2em] uppercase text-white/20 font-['Jost']">
                Joey 2026 Collection
              </p>
            </div>
          </div>
        </>
      )}
    </>
  );
}
