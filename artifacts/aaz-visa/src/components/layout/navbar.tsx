import { useState, useEffect } from "react";
import { Menu, X } from "lucide-react";
import { Button } from "@/components/ui/button";

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const scrollTo = (id: string) => {
    setMobileOpen(false);
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: "smooth" });
    }
  };

  const navLinks = [
    { name: "Home", id: "hero" },
    { name: "Services", id: "services" },
    { name: "Apply Now", id: "apply" },
    { name: "About", id: "about" },
    { name: "Contact", id: "contact" },
  ];

  return (
    <nav className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${scrolled ? 'bg-background/80 backdrop-blur-lg border-b border-white/10 shadow-lg' : 'bg-transparent'}`}>
      <div className="max-w-7xl mx-auto px-6 h-20 flex items-center justify-between">
        <div className="flex items-center gap-2 cursor-pointer" onClick={() => scrollTo("hero")}>
          <span className="text-2xl font-bold tracking-tighter text-gradient-gold">AAZ</span>
          <span className="text-xl font-medium tracking-tight text-white hidden sm:block">VISA EXPORT</span>
        </div>

        {/* Desktop Nav */}
        <div className="hidden md:flex items-center gap-8">
          {navLinks.map(link => (
            <button key={link.id} onClick={() => scrollTo(link.id)} className="text-sm font-medium text-white/80 hover:text-white hover:text-gradient-gold transition-colors">
              {link.name}
            </button>
          ))}
          <Button onClick={() => scrollTo("apply")} className="bg-primary text-primary-foreground hover:bg-primary/90 font-semibold rounded-full px-6">
            Get Started
          </Button>
        </div>

        {/* Mobile Toggle */}
        <button className="md:hidden text-white" onClick={() => setMobileOpen(!mobileOpen)}>
          {mobileOpen ? <X /> : <Menu />}
        </button>
      </div>

      {/* Mobile Nav */}
      {mobileOpen && (
        <div className="md:hidden absolute top-20 left-0 right-0 bg-background/95 backdrop-blur-xl border-b border-white/10 p-6 flex flex-col gap-6 shadow-2xl">
          {navLinks.map(link => (
            <button key={link.id} onClick={() => scrollTo(link.id)} className="text-lg font-medium text-white/80 text-left">
              {link.name}
            </button>
          ))}
          <Button onClick={() => scrollTo("apply")} className="w-full bg-primary text-primary-foreground font-semibold rounded-full">
            Get Started
          </Button>
        </div>
      )}
    </nav>
  );
}
