import { Mail, MapPin, Phone } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";

export default function Contact() {
  return (
    <section id="contact" className="py-24 bg-background">
      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-5xl font-bold mb-4">Get in <span className="text-gradient-gold">Touch</span></h2>
          <p className="text-muted-foreground text-lg">Have questions? We're here to help you start your journey.</p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
          {/* Contact Info & Map */}
          <div className="space-y-8">
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
              <div className="glass p-6 rounded-xl border-white/5 text-center">
                <div className="w-12 h-12 bg-primary/20 rounded-full flex items-center justify-center mx-auto mb-4 text-primary">
                  <Phone className="w-5 h-5" />
                </div>
                <h3 className="font-semibold text-white mb-2">Call Us</h3>
                <p className="text-sm text-white/70">+91 8818852109</p>
              </div>
              <div className="glass p-6 rounded-xl border-white/5 text-center">
                <div className="w-12 h-12 bg-primary/20 rounded-full flex items-center justify-center mx-auto mb-4 text-primary">
                  <Mail className="w-5 h-5" />
                </div>
                <h3 className="font-semibold text-white mb-2">Email</h3>
                <p className="text-sm text-white/70 break-all">info.aazvisa@gmail.com</p>
              </div>
              <div className="glass p-6 rounded-xl border-white/5 text-center">
                <div className="w-12 h-12 bg-primary/20 rounded-full flex items-center justify-center mx-auto mb-4 text-primary">
                  <MapPin className="w-5 h-5" />
                </div>
                <h3 className="font-semibold text-white mb-2">Location</h3>
                <p className="text-sm text-white/70">Tikamgarh, M.P.</p>
              </div>
            </div>

            <div className="w-full h-[300px] rounded-xl overflow-hidden glass border-white/10 p-1">
              {/* Map placeholder */}
              <iframe 
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d115456.96135245846!2d78.75161314631388!3d24.743775685816987!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x397c0f162c82b13b%3A0x6b633018249b6b7b!2sTikamgarh%2C%20Madhya%20Pradesh!5e0!3m2!1sen!2sin!4v1700000000000!5m2!1sen!2sin" 
                width="100%" 
                height="100%" 
                style={{ border: 0, borderRadius: '0.5rem' }} 
                allowFullScreen={true} 
                loading="lazy" 
                referrerPolicy="no-referrer-when-downgrade"
              ></iframe>
            </div>
          </div>

          {/* Quick Contact Form */}
          <div className="glass p-8 rounded-2xl border-white/10">
            <h3 className="text-2xl font-bold text-white mb-6">Send a Message</h3>
            <form className="space-y-6" onSubmit={(e) => { e.preventDefault(); alert("Message sent! We'll reply soon."); }}>
              <div className="space-y-2">
                <label className="text-sm font-medium text-white/80">Name</label>
                <Input required placeholder="Your Name" className="bg-black/20 border-white/10" />
              </div>
              <div className="space-y-2">
                <label className="text-sm font-medium text-white/80">Email / Mobile</label>
                <Input required placeholder="Contact details" className="bg-black/20 border-white/10" />
              </div>
              <div className="space-y-2">
                <label className="text-sm font-medium text-white/80">Message</label>
                <Textarea required placeholder="How can we help you?" className="bg-black/20 border-white/10 min-h-[120px]" />
              </div>
              <Button type="submit" className="w-full bg-primary hover:bg-primary/90 text-primary-foreground h-12">
                Send Message
              </Button>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
}
