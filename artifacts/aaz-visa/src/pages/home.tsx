import { useEffect } from "react";
import Navbar from "@/components/layout/navbar";
import Footer from "@/components/layout/footer";
import Hero from "@/components/sections/hero";
import Services from "@/components/sections/services";
import Countries from "@/components/sections/countries";
import ApplicationForm from "@/components/sections/application-form";
import Payment from "@/components/sections/payment";
import Testimonials from "@/components/sections/testimonials";
import About from "@/components/sections/about";
import Contact from "@/components/sections/contact";
import WhatsAppBtn from "@/components/shared/whatsapp-btn";
import Chatbot from "@/components/shared/chatbot";

export default function Home() {
  useEffect(() => {
    document.documentElement.classList.add('dark');
    return () => {
      document.documentElement.classList.remove('dark');
    };
  }, []);

  return (
    <div className="min-h-screen bg-background text-foreground overflow-hidden">
      <Navbar />
      <main>
        <Hero />
        <Services />
        <Countries />
        <ApplicationForm />
        <Payment />
        <Testimonials />
        <About />
        <Contact />
      </main>
      <Footer />
      <WhatsAppBtn />
      <Chatbot />
    </div>
  );
}
