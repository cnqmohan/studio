"use client";

import { useState, useEffect } from "react";
import Header from "@/components/header";
import HeroSection from "@/components/sections/hero-section";
import AboutSection from "@/components/sections/about-section";
import ProjectsSection from "@/components/sections/projects-section";
import ContactSection from "@/components/sections/contact-section";
import { Separator } from "@/components/ui/separator";
import { MotionConfig } from "framer-motion";

export default function Home() {
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };

    window.addEventListener("scroll", handleScroll);
    handleScroll();

    return () => {
      window.removeEventListener("scroll", handleScroll);
    };
  }, []);

  return (
    <MotionConfig transition={{ duration: 0.8, ease: [0.32, 0.72, 0, 1] }}>
      <div className="flex flex-col min-h-screen bg-background">
        <Header isScrolled={isScrolled} />
        <main className="flex-grow">
          <HeroSection isScrolled={isScrolled} />
          <div className="container mx-auto px-4 sm:px-6 lg:px-8 space-y-24 md:space-y-32 my-24 md:my-32">
            <AboutSection />
            <ProjectsSection />
            <ContactSection />
          </div>
        </main>
        <footer className="bg-background border-t border-border/50">
          <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-6 text-center text-muted-foreground text-sm">
            © {new Date().getFullYear()} Fraemi-Vision. All rights reserved.
          </div>
        </footer>
      </div>
    </MotionConfig>
  );
}
