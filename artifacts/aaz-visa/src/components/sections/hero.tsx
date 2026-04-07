import { useState, useEffect } from "react";
import { Button } from "@/components/ui/button";
import { motion } from "framer-motion";

const IMAGES = [
  "https://images.unsplash.com/photo-1499856871958-5b9627545d1a?w=1920&q=80", // Paris
  "https://images.unsplash.com/photo-1512453979434-d4b2320b92e7?w=1920&q=80", // Dubai
  "https://images.unsplash.com/photo-1503614472-8c93d56e92ce?w=1920&q=80", // Canada
  "https://images.unsplash.com/photo-1496442226666-8d4d0e62e6e9?w=1920&q=80", // New York
  "https://images.unsplash.com/photo-1513635269975-59663e0ac1ad?w=1920&q=80", // London
  "https://images.unsplash.com/photo-1503899036084-c55cdd92da26?w=1920&q=80", // Tokyo
  "https://images.unsplash.com/photo-1525625293386-3f8f99389edd?w=1920&q=80", // Singapore
  "https://images.unsplash.com/photo-1514282401047-d79a71a590e8?w=1920&q=80", // Maldives
];

export default function Hero() {
  const [currentImage, setCurrentImage] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentImage((prev) => (prev + 1) % IMAGES.length);
    }, 4000);
    return () => clearInterval(timer);
  }, []);

  const scrollTo = (id: string) => {
    const element = document.getElementById(id);
    if (element) element.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <section id="hero" className="relative min-h-[100dvh] flex items-center justify-center overflow-hidden pt-20">
      {/* Background Images */}
      {IMAGES.map((img, index) => (
        <div
          key={img}
          className="absolute inset-0 transition-opacity duration-1000 ease-in-out"
          style={{
            opacity: index === currentImage ? 0.6 : 0,
            backgroundImage: `url(${img})`,
            backgroundSize: "cover",
            backgroundPosition: "center",
          }}
        />
      ))}
      <div className="absolute inset-0 bg-gradient-to-t from-background via-background/60 to-transparent" />

      {/* Content */}
      <div className="relative z-10 max-w-7xl mx-auto px-6 text-center">
        <motion.h1 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="text-5xl md:text-7xl font-bold tracking-tight mb-6 text-gradient-gold"
        >
          Your Gateway to 190+ Countries
        </motion.h1>
        <motion.p 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="text-xl md:text-2xl text-white/90 mb-10 max-w-2xl mx-auto font-light tracking-wide"
        >
          Expert Visa Consultancy for All Countries. Make your dream of traveling the world a reality with AAZ VISA EXPORT.
        </motion.p>
        
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.4 }}
          className="flex flex-col sm:flex-row gap-4 justify-center"
        >
          <Button size="lg" onClick={() => scrollTo('apply')} className="bg-primary text-primary-foreground hover:bg-primary/90 text-lg px-8 h-14 rounded-full">
            Apply Now
          </Button>
          <Button size="lg" variant="outline" onClick={() => scrollTo('contact')} className="text-lg px-8 h-14 rounded-full border-white/20 hover:bg-white/10 bg-transparent text-white">
            Contact Us
          </Button>
        </motion.div>

        {/* Stats */}
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.6 }}
          className="mt-20 grid grid-cols-2 md:grid-cols-4 gap-8 max-w-4xl mx-auto glass p-8 rounded-2xl"
        >
          <Stat number="1000+" label="Visas Processed" />
          <Stat number="190+" label="Countries" />
          <Stat number="10+" label="Years Experience" />
          <Stat number="50000+" label="Happy Clients" />
        </motion.div>
      </div>
    </section>
  );
}

function Stat({ number, label }: { number: string, label: string }) {
  return (
    <div className="flex flex-col items-center">
      <div className="text-3xl md:text-4xl font-bold text-gradient-gold mb-2">{number}</div>
      <div className="text-sm md:text-base text-white/80 font-medium uppercase tracking-wider">{label}</div>
    </div>
  );
}
