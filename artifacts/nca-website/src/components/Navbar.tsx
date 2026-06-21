import { useState, useEffect } from "react";
import { Menu, X } from "lucide-react";
import { Button } from "@/components/ui/button";

const navLinks = [
  { name: "About", href: "#about" },
  { name: "Programs", href: "#programs" },
  { name: "Faculty", href: "#faculty" },
  { name: "Reviews", href: "#reviews" },
  { name: "Gallery", href: "#gallery" },
  { name: "Admission", href: "#admission" },
  { name: "Contact", href: "#contact" },
];

export default function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const handleScrollTo = (e: React.MouseEvent<HTMLAnchorElement>, href: string) => {
    e.preventDefault();
    setIsMobileMenuOpen(false);
    const element = document.querySelector(href);
    if (element) {
      element.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        isScrolled
          ? "bg-white/90 backdrop-blur-md shadow-sm dark:bg-slate-900/90 py-3"
          : "bg-transparent py-5"
      }`}
    >
      <div className="container mx-auto px-4 md:px-6">
        <div className="flex items-center justify-between">
          {/* Logo */}
          <a
            href="#"
            onClick={(e) => handleScrollTo(e, "#")}
            className="group flex flex-col"
          >
            <span className={`text-2xl md:text-3xl font-heading font-black tracking-tight ${isScrolled ? "text-primary" : "text-white"}`}>
              NCA
            </span>
            <span className={`text-[0.6rem] md:text-xs font-subheading font-semibold uppercase tracking-wider overflow-hidden max-w-0 group-hover:max-w-[200px] transition-all duration-500 ease-out whitespace-nowrap ${isScrolled ? "text-slate-600" : "text-slate-200"}`}>
              National Coaching Academy
            </span>
          </a>

          {/* Desktop Nav */}
          <nav className="hidden md:flex items-center space-x-1 lg:space-x-2">
            {navLinks.map((link) => (
              <a
                key={link.name}
                href={link.href}
                onClick={(e) => handleScrollTo(e, link.href)}
                className={`px-3 py-2 text-sm font-subheading font-medium rounded-md transition-colors ${
                  isScrolled
                    ? "text-slate-700 hover:text-primary hover:bg-slate-100 dark:text-slate-300 dark:hover:bg-slate-800"
                    : "text-slate-100 hover:text-white hover:bg-white/10"
                }`}
              >
                {link.name}
              </a>
            ))}
            <Button
              className={`ml-4 font-subheading font-semibold ${
                !isScrolled ? "bg-white text-primary hover:bg-slate-100" : ""
              }`}
              onClick={() => {
                const el = document.querySelector("#admission");
                if (el) el.scrollIntoView({ behavior: "smooth" });
              }}
            >
              Apply Now
            </Button>
          </nav>

          {/* Mobile Menu Toggle */}
          <button
            className="md:hidden p-2"
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            aria-label="Toggle menu"
          >
            {isMobileMenuOpen ? (
              <X className={`w-6 h-6 ${isScrolled ? "text-slate-900 dark:text-white" : "text-white"}`} />
            ) : (
              <Menu className={`w-6 h-6 ${isScrolled ? "text-slate-900 dark:text-white" : "text-white"}`} />
            )}
          </button>
        </div>
      </div>

      {/* Mobile Nav */}
      <div
        className={`md:hidden absolute top-full left-0 right-0 bg-white dark:bg-slate-900 shadow-lg border-t dark:border-slate-800 transition-all duration-300 overflow-hidden ${
          isMobileMenuOpen ? "max-h-screen opacity-100" : "max-h-0 opacity-0"
        }`}
      >
        <nav className="flex flex-col p-4 space-y-2">
          {navLinks.map((link) => (
            <a
              key={link.name}
              href={link.href}
              onClick={(e) => handleScrollTo(e, link.href)}
              className="px-4 py-3 text-base font-subheading font-medium text-slate-800 dark:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-800 rounded-md"
            >
              {link.name}
            </a>
          ))}
          <Button 
            className="w-full mt-4 font-subheading"
            onClick={() => {
              setIsMobileMenuOpen(false);
              const el = document.querySelector("#admission");
              if (el) el.scrollIntoView({ behavior: "smooth" });
            }}
          >
            Apply Now
          </Button>
        </nav>
      </div>
    </header>
  );
}
