export default function Footer() {
  return (
    <footer className="bg-slate-950 py-12 border-t border-white/5 text-white/60">
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-8">
          <div>
            <h3 className="text-xl font-bold text-gradient-gold mb-4">AAZ VISA EXPORT</h3>
            <p className="text-sm leading-relaxed max-w-sm">
              Your trusted partner for global travel. Providing premium visa consultancy, work permits, and holiday packages from Tikamgarh to the world.
            </p>
          </div>
          <div>
            <h4 className="text-white font-semibold mb-4">Quick Links</h4>
            <ul className="space-y-2 text-sm">
              <li><a href="#services" className="hover:text-primary transition-colors">Our Services</a></li>
              <li><a href="#countries" className="hover:text-primary transition-colors">Supported Countries</a></li>
              <li><a href="#apply" className="hover:text-primary transition-colors">Apply Now</a></li>
              <li><a href="/admin" className="hover:text-primary transition-colors">Admin Login</a></li>
            </ul>
          </div>
          <div>
            <h4 className="text-white font-semibold mb-4">Contact</h4>
            <ul className="space-y-2 text-sm">
              <li>Tikamgarh, Madhya Pradesh</li>
              <li>+91 8818852109</li>
              <li>info.aazvisa@gmail.com</li>
            </ul>
          </div>
        </div>
        <div className="pt-8 border-t border-white/10 text-center text-sm">
          <p>&copy; {new Date().getFullYear()} AAZ VISA EXPORT. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
}
