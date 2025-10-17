"use client";
import { useState, useEffect } from "react";
import { Link } from "react-scroll";
import { FiMenu, FiX } from "react-icons/fi";

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 50);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const items = ["home", "about", "library", "contact"];

  return (
    <header className={`fixed w-full z-50 transition ${scrolled ? "bg-white/80 backdrop-blur-md shadow-md" : "bg-transparent"}`}>
      <div className="max-w-7xl mx-auto flex items-center justify-between px-6 py-3">
        <div className="flex items-center gap-3">
          <div className="text-2xl font-extrabold text-blue-600">📚 ReadVerse</div>
          <div className="text-sm text-gray-600 hidden sm:block">A modern online library</div>
        </div>

        <nav className="hidden sm:flex gap-6 items-center">
          {items.map(i => (
            <Link key={i} to={i} smooth offset={-80} duration={600} className="cursor-pointer text-gray-700 hover:text-blue-600">
              {i.charAt(0).toUpperCase() + i.slice(1)}
            </Link>
          ))}
        </nav>

        {/* mobile button */}
        <button className="sm:hidden p-2" onClick={() => setOpen(!open)} aria-label="menu">
          {open ? <FiX size={24} /> : <FiMenu size={24} />}
        </button>
      </div>

      {/* mobile menu */}
      <div className={`sm:hidden bg-white/95 shadow-md transition-max-h duration-300 overflow-hidden ${open ? "max-h-60" : "max-h-0"}`}>
        <div className="flex flex-col px-6 py-4 gap-3">
          {items.map(i => (
            <Link key={i} to={i} smooth offset={-70} duration={600} onClick={() => setOpen(false)} className="cursor-pointer text-gray-700 py-2 border-b">
              {i.charAt(0).toUpperCase() + i.slice(1)}
            </Link>
          ))}
        </div>
      </div>
    </header>
  );
}
