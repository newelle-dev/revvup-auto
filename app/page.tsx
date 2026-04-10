"use client";

import { ContactSection } from "@/app/components/ContactSection";
import { FooterSection } from "@/app/components/FooterSection";
import { HeroSection } from "@/app/components/HeroSection";
import { NavBar } from "@/app/components/NavBar";
import { ServicesSection } from "@/app/components/ServicesSection";
import { TestimonialsSection } from "@/app/components/TestimonialsSection";

export default function App() {
  return (
    <div className="min-h-screen flex flex-col">
      <NavBar />
      <HeroSection />
      <ServicesSection />
      <TestimonialsSection />
      <ContactSection />
      <FooterSection />
    </div>
  );
}
