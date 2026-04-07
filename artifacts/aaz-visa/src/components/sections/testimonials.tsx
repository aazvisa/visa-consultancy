import { motion } from "framer-motion";
import { Star } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";

const testimonials = [
  {
    name: "Rahul Sharma",
    location: "Mumbai",
    image: "https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?w=400&q=80",
    text: "AAZ VISA EXPORT made my Canada work permit process incredibly smooth. Abhishek sir was always available to answer my queries. Highly recommended!",
  },
  {
    name: "Priya Patel",
    location: "Delhi",
    image: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=400&q=80",
    text: "Got my Schengen tourist visa within 10 days! The documentation guidance was perfect. Their expertise truly shows in how they handle complex cases.",
  },
  {
    name: "Amit Kumar",
    location: "Bhopal",
    image: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=400&q=80",
    text: "Booked a complete Dubai holiday package including visas and flights. Everything was perfectly arranged. The premium service they provide is unmatched in Tikamgarh.",
  },
  {
    name: "Sneha Reddy",
    location: "Pune",
    image: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=400&q=80",
    text: "I was struggling with my UK student visa, but AAZ sorted it out seamlessly. Their attention to detail in document preparation is what got me the approval.",
  }
];

export default function Testimonials() {
  return (
    <section className="py-24 bg-background relative overflow-hidden">
      {/* Decorative background element */}
      <div className="absolute top-0 right-0 w-1/2 h-full bg-primary/5 blur-[150px] pointer-events-none" />
      
      <div className="max-w-7xl mx-auto px-6 relative z-10">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-5xl font-bold mb-4">Client <span className="text-gradient-gold">Stories</span></h2>
          <p className="text-muted-foreground text-lg max-w-2xl mx-auto">Join thousands of happy travelers who trusted us with their global aspirations.</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {testimonials.map((t, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
            >
              <Card className="glass h-full border-white/5 bg-black/20 hover:bg-black/40 transition-colors">
                <CardContent className="p-6 flex flex-col h-full">
                  <div className="flex items-center gap-1 text-primary mb-4">
                    {[1,2,3,4,5].map(star => <Star key={star} className="w-4 h-4 fill-current" />)}
                  </div>
                  <p className="text-white/80 flex-grow italic mb-6">"{t.text}"</p>
                  <div className="flex items-center gap-4 mt-auto">
                    <img src={t.image} alt={t.name} className="w-12 h-12 rounded-full object-cover border-2 border-primary/50" />
                    <div>
                      <div className="font-semibold text-white">{t.name}</div>
                      <div className="text-sm text-primary/80">{t.location}</div>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
