import { Menu, X, ArrowUpRight } from "lucide-react";
import { useState } from "react";

const navLinks = [
  { label: "Home", href: "#" },
  { label: "FAQs", href: "#" },
  { label: "Blog", href: "#" },
  { label: "Contact Us", href: "#" },
];

export default function Header() {
  const [open, setOpen] = useState(false);

  return (
    <header className="absolute top-6 left-0 right-0 z-50">
      <div className="mx-auto w-[78%]">
                
        {/* Navbar Container */}
        <div className="flex items-center justify-between rounded-full border border-white/40 bg-white/10 px-6 py-3 backdrop-blur-md">
          
          {/* Logo */}
          <div className="flex items-center">
            <img
              src="public/images/logo.png"
              alt="Valam"
              className="h-14 w-auto object-contain"
            />
          </div>

          {/* Desktop Menu */}
          <nav className="hidden md:flex items-center gap-16">
            {navLinks.map((link, index) => (
              <a
                key={index}
                href={link.href}
                className={`text-white text-[18px] font-medium relative ${
                  link.label === "Home"
                    ? "after:absolute after:left-0 after:-bottom-2 after:h-[2px] after:w-full after:bg-white"
                    : ""
                }`}
              >
                {link.label}
              </a>
            ))}
          </nav>

          {/* Buttons */}
          <div className="hidden md:flex items-center gap-4">
            
            {/* Outline Button */}
            <button className="rounded-full border border-white px-8 py-4 text-white text-lg font-medium transition hover:bg-white hover:text-black">
              Sign In
            </button>

            {/* White Button */}
            <button className="flex items-center gap-2 rounded-full bg-white px-8 py-4 text-lg font-semibold text-black transition hover:scale-105">
              Sign In
              <ArrowUpRight className="h-5 w-5" />
            </button>
          </div>

          {/* Mobile Menu Button */}
          <button
            className="md:hidden text-white"
            onClick={() => setOpen(!open)}
          >
            {open ? <X size={28} /> : <Menu size={28} />}
          </button>
        </div>

        {/* Mobile Menu */}
        {open && (
          <div className="mt-4 rounded-3xl border border-white/20 bg-white/10 p-6 backdrop-blur-xl md:hidden">
            <nav className="flex flex-col gap-5">
              {navLinks.map((link, index) => (
                <a
                  key={index}
                  href={link.href}
                  className="text-lg text-white"
                >
                  {link.label}
                </a>
              ))}
            </nav>

            <div className="mt-6 flex flex-col gap-3">
              <button className="rounded-full border border-white py-3 text-white">
                Sign In
              </button>

              <button className="rounded-full bg-white py-3 font-semibold text-black">
                Get Started
              </button>
            </div>
          </div>
        )}
      </div>
    </header>
  );
}