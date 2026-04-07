import { motion } from "framer-motion";
import { Plane, Building, Briefcase, Map, Ticket, Calendar, Building2, Shield } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

const services = [
  { icon: Plane, title: "Tourist Visa", desc: "Hassle-free tourist visa processing for over 190 countries worldwide." },
  { icon: Building, title: "Visit Visa", desc: "Expert assistance for family and friend visit visas with complete documentation." },
  { icon: Briefcase, title: "Work Permit", desc: "Guidance and processing for international work permits and employment visas." },
  { icon: Map, title: "Holiday Packages", desc: "Curated holiday packages tailored to your budget and destination preferences." },
  { icon: Ticket, title: "Ticket Booking", desc: "Competitive rates on international and domestic flight bookings." },
  { icon: Calendar, title: "VFS Appointment", desc: "Quick and confirmed VFS appointment bookings for Schengen and other regions." },
  { icon: Building2, title: "Business Visa", desc: "Streamlined business visa processing for corporate travel and meetings." },
  { icon: Shield, title: "Travel Insurance", desc: "Comprehensive travel insurance plans covering medical and trip emergencies." },
];

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.1
    }
  }
};

const itemVariants = {
  hidden: { opacity: 0, y: 20 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.5 }
  }
};

export default function Services() {
  return (
    <section id="services" className="py-24 bg-background relative">
      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-5xl font-bold mb-4">Our <span className="text-gradient-gold">Services</span></h2>
          <p className="text-muted-foreground text-lg max-w-2xl mx-auto">Comprehensive visa and travel solutions designed to make your international journey seamless and stress-free.</p>
        </div>

        <motion.div 
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6"
        >
          {services.map((service, index) => (
            <motion.div key={index} variants={itemVariants}>
              <Card className="glass h-full hover:-translate-y-2 transition-transform duration-300 border-white/5 bg-white/5 hover:bg-white/10 group cursor-pointer">
                <CardHeader>
                  <div className="w-12 h-12 rounded-full bg-primary/20 flex items-center justify-center mb-4 text-primary group-hover:scale-110 transition-transform">
                    <service.icon className="w-6 h-6" />
                  </div>
                  <CardTitle className="text-xl font-semibold tracking-tight text-white">{service.title}</CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-white/60 leading-relaxed">{service.desc}</p>
                </CardContent>
              </Card>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
