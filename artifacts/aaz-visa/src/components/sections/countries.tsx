import { motion } from "framer-motion";

const countries = [
  { name: "USA", flag: "🇺🇸" }, { name: "UK", flag: "🇬🇧" }, { name: "Canada", flag: "🇨🇦" },
  { name: "Australia", flag: "🇦🇺" }, { name: "UAE", flag: "🇦🇪" }, { name: "France", flag: "🇫🇷" },
  { name: "Germany", flag: "🇩🇪" }, { name: "Japan", flag: "🇯🇵" }, { name: "Singapore", flag: "🇸🇬" },
  { name: "Malaysia", flag: "🇲🇾" }, { name: "Thailand", flag: "🇹🇭" }, { name: "New Zealand", flag: "🇳🇿" },
  { name: "Netherlands", flag: "🇳🇱" }, { name: "Italy", flag: "🇮🇹" }, { name: "Spain", flag: "🇪🇸" },
  { name: "Portugal", flag: "🇵🇹" }, { name: "Sweden", flag: "🇸🇪" }, { name: "Norway", flag: "🇳🇴" },
  { name: "Denmark", flag: "🇩🇰" }, { name: "Austria", flag: "🇦🇹" }, { name: "Switzerland", flag: "🇨🇭" },
  { name: "Belgium", flag: "🇧🇪" }, { name: "Czech Republic", flag: "🇨🇿" }, { name: "Poland", flag: "🇵🇱" },
  { name: "Hungary", flag: "🇭🇺" }, { name: "Romania", flag: "🇷🇴" }, { name: "Greece", flag: "🇬🇷" },
  { name: "Turkey", flag: "🇹🇷" }, { name: "China", flag: "🇨🇳" }, { name: "South Korea", flag: "🇰🇷" },
  { name: "Bahrain", flag: "🇧🇭" }, { name: "Qatar", flag: "🇶🇦" }, { name: "Oman", flag: "🇴🇲" },
  { name: "Kuwait", flag: "🇰🇼" }, { name: "Saudi Arabia", flag: "🇸🇦" }, { name: "South Africa", flag: "🇿🇦" },
  { name: "Kenya", flag: "🇰🇪" }, { name: "Egypt", flag: "🇪🇬" }, { name: "Brazil", flag: "🇧🇷" },
  { name: "Argentina", flag: "🇦🇷" }, { name: "Mexico", flag: "🇲🇽" }, { name: "Russia", flag: "🇷🇺" },
  { name: "Indonesia", flag: "🇮🇩" }, { name: "Vietnam", flag: "🇻🇳" }, { name: "Philippines", flag: "🇵🇭" },
  { name: "Cambodia", flag: "🇰🇭" }, { name: "Nepal", flag: "🇳🇵" }, { name: "Sri Lanka", flag: "🇱🇰" },
  { name: "Bangladesh", flag: "🇧🇩" }
];

export default function Countries() {
  return (
    <section id="countries" className="py-24 bg-slate-900/50 relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-5xl font-bold mb-4">We Cover <span className="text-gradient-gold">190+ Countries</span></h2>
          <p className="text-muted-foreground text-lg max-w-2xl mx-auto">Wherever your destination, our experts are ready to guide you through the visa process.</p>
        </div>

        <div className="flex flex-wrap justify-center gap-3 md:gap-4">
          {countries.map((country, index) => (
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.02, duration: 0.3 }}
              key={index}
              className="flex items-center gap-2 bg-white/5 border border-white/10 rounded-full px-4 py-2 hover:bg-primary/20 hover:border-primary/50 transition-colors cursor-default"
            >
              <span className="text-xl">{country.flag}</span>
              <span className="text-sm font-medium text-white/90">{country.name}</span>
            </motion.div>
          ))}
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            className="flex items-center gap-2 bg-primary/10 border border-primary/30 rounded-full px-4 py-2 text-primary font-semibold"
          >
            And many more...
          </motion.div>
        </div>
      </div>
    </section>
  );
}
