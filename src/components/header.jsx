import { useState } from "react";

export default function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <nav className="fixed top-0 left-0 w-full bg-white backdrop-blur-lg z-40 border-white/10 border-b">
      <div className="max-w-5xl mx-auto px-4">
        <div className="flex justify-between items-center h-16">

         
          <a href="#hero">Iviwe<span className="font-bold">.TheDev</span></a>

          {/* Burger — mobile/Tablet */}
          <button
            className="md:hidden text-2xl cursor-pointer z-40"
            onClick={() => setMenuOpen(!menuOpen)}
            aria-label="Toggle menu"
          >
            {menuOpen ? "✕" : "☰"}
          </button>

          {/* Desktop links */}
          <div className="hidden md:flex items-center space-x-8">
            <a href="#hero"      className="hover:text-[#77B6EA]">Home</a>
            <a href="#about"   className="hover:text-[#77B6EA]">About Me</a>
            <a href="#tech-stack" className="hover:text-[#77B6EA]">Tech Stack</a>
            <a href="#contact" className="hover:text-[#77B6EA]">Contact Me</a>
          </div>

        </div>
      </div>

      {/* Mobile dropdown */}
      {menuOpen && (
        <div className="md:hidden border-t border-white/10 bg-white px-4 py-4 flex flex-col gap-4">
          <a href="#hero"      onClick={() => setMenuOpen(false)} className="hover:text-[#77B6EA]">Home</a>
          <a href="#about"   onClick={() => setMenuOpen(false)} className="hover:text-[#77B6EA]">About Me</a>
          <a href="#tech-stack" onClick={() => setMenuOpen(false)} className="hover:text-[#77B6EA]">Tech Stack</a>
          <a href="#contact" onClick={() => setMenuOpen(false)} className="hover:text-[#77B6EA]">Contact Me</a>
        </div>
      )}
    </nav>
  );
}