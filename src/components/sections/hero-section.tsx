"use client";

import { cn } from "@/lib/utils";
import Logo from "@/components/logo";
import { ArrowDown } from "lucide-react";
import { motion } from "framer-motion";


export default function HeroSection({ isScrolled }: { isScrolled: boolean }) {
  return (
    <section
      id="hero"
      className="relative flex flex-col items-center justify-center min-h-screen text-center px-4"
    >
      <div className="flex flex-col items-center justify-center">
        <motion.div
          initial={{ opacity: 1 }}
          animate={{ opacity: isScrolled ? 0 : 1 }}
          transition={{ duration: 0.5 }}
        >
          <Logo className="h-24 w-24 md:h-32 md:w-32 text-primary mb-6" />
        </motion.div>
        
        <div className="h-[40px] flex items-center gap-3">
           <div className="w-8" />
          {!isScrolled && (
            <div>
              <motion.h1
                layoutId="company-name"
                className="font-headline text-3xl font-bold text-foreground"
              >
                Fraemi-Vision
              </motion.h1>
            </div>
          )}
        </div>

        <motion.p
          className="mt-4 text-lg md:text-xl text-foreground/70 max-w-2xl"
        >
          Crafting digital experiences that captivate and inspire.
        </motion.p>
      </div>
      <div className="absolute bottom-10 animate-bounce">
        <a href="#about" aria-label="Scroll to about section">
          <ArrowDown className="h-6 w-6 text-foreground/50" />
        </a>
      </div>
    </section>
  );
}
