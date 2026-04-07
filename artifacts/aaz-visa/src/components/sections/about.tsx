export default function About() {
  return (
    <section id="about" className="py-24 bg-slate-900/50">
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          <div>
            <h2 className="text-3xl md:text-5xl font-bold mb-6">About <span className="text-gradient-gold">AAZ VISA EXPORT</span></h2>
            <div className="space-y-6 text-lg text-white/70 leading-relaxed font-light">
              <p>
                AAZ VISA EXPORT is a premier travel and visa consultancy based in Tikamgarh, Madhya Pradesh, founded by <strong className="text-white font-semibold">Abhishek Ahirwar</strong>.
              </p>
              <p>
                With over a decade of experience in visa processing, documentation assistance, and travel planning, we have successfully guided 1000+ clients in obtaining visas for 190+ countries worldwide.
              </p>
              <p>
                Our expert team handles every aspect of your visa application — from document preparation and VFS appointment booking to complete travel planning. We specialize in Tourist Visas, Work Permits, Business Visas, and Holiday Packages for destinations across the globe.
              </p>
              <p className="text-primary font-medium text-xl pt-4 italic">
                "At AAZ VISA EXPORT, we believe every dream of traveling the world deserves to come true. Trust us to be your gateway to the world."
              </p>
            </div>
          </div>
          <div className="relative">
            <div className="aspect-square md:aspect-[4/3] rounded-2xl overflow-hidden glass border-white/10 p-2">
              <img 
                src="https://images.unsplash.com/photo-1436491865332-7a61a109cc05?w=800&q=80" 
                alt="Airplane flying globally" 
                className="w-full h-full object-cover rounded-xl"
              />
            </div>
            <div className="absolute -bottom-8 -left-8 bg-primary text-primary-foreground p-8 rounded-2xl shadow-2xl hidden md:block">
              <div className="text-4xl font-bold mb-1">10+</div>
              <div className="text-sm font-medium uppercase tracking-wider">Years of Trust</div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
