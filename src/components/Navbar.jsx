import { useState, useEffect } from "react";
import logo from "../assets/logo.png";

function Navbar() {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const links = [
    { label: "Início", href: "#hero" },
    { label: "Por que Landing Page", href: "#why" },
    { label: "Benefícios", href: "#benefits" },
    { label: "Exemplos", href: "#examples" },
    { label: "Contato", href: "#cta" },
  ];

  // Função para rolagem suave
  const handleScrollTo = (href) => {
    const target = document.querySelector(href);
    if (target) {
      target.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <nav
      className={`fixed w-full z-50 backdrop-blur-md transition-all duration-300 ${
        scrolled ? "bg-[#0A0A23]/90 shadow-lg" : "bg-transparent"
      }`}
    >
      <div className="container mx-auto px-6 py-4 flex justify-between items-center">
        {/* Logo responsiva */}
        <div className="flex items-center">
          <img
            src={logo}
            alt="Logo"
            className="h-8 sm:h-10 md:h-12 lg:h-14 object-contain"
          />
        </div>

        {/* Links desktop */}
        <ul className="hidden md:flex gap-8">
          {links.map((link, idx) => (
            <li key={idx}>
              <button
                onClick={() => handleScrollTo(link.href)}
                className="text-white hover:text-transparent bg-clip-text bg-gradient-to-r from-pink-500 via-purple-500 to-cyan-400 transition-all duration-300 font-semibold cursor-pointer"
              >
                {link.label}
              </button>
            </li>
          ))}
        </ul>

        {/* Menu mobile */}
        <MobileMenu links={links} handleScrollTo={handleScrollTo} />
      </div>
    </nav>
  );
}

// Menu mobile
function MobileMenu({ links, handleScrollTo }) {
  const [open, setOpen] = useState(false);

  return (
    <div className="md:hidden relative">
      <button
        onClick={() => setOpen(!open)}
        className="text-white text-2xl focus:outline-none"
      >
        {open ? "✖" : "☰"}
      </button>

      {open && (
        <div className="absolute top-full right-0 w-56 bg-[#0A0A23] rounded-b-xl shadow-lg overflow-hidden mt-2">
          <ul className="flex flex-col p-4 gap-4">
            {links.map((link, idx) => (
              <li key={idx}>
                <button
                  onClick={() => {
                    handleScrollTo(link.href);
                    setOpen(false); // Fecha menu mobile ao clicar
                  }}
                  className="text-white hover:text-transparent bg-clip-text bg-gradient-to-r from-pink-500 via-purple-500 to-cyan-400 font-semibold block text-left"
                >
                  {link.label}
                </button>
              </li>
            ))}
          </ul>
        </div>
      )}
    </div>
  );
}

export default Navbar;
