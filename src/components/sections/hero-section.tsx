import { cn } from "@/lib/utils";
import Logo from "@/components/logo";
import { ArrowDown } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";


export default function HeroSection({ isScrolled }: { isScrolled: boolean }) {
  return (
    <section
      id="hero"
      className="relative flex flex-col items-center justify-center min-h-screen text-center px-4"
    >
      <div className="flex flex-col items-center justify-center">
        <motion.div layoutId="logo"
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8, ease: "easeOut" }}
        >
          <Logo className="h-24 w-24 md:h-32 md:w-32 text-primary mb-6" />
        </motion.div>
        <AnimatePresence>
          {!isScrolled && (
            <motion.h1
              layoutId="company-name"
              exit={{ opacity: 0, y: -20 }}
              className="font-headline text-5xl md:text-7xl font-bold text-foreground"
            >
              Fraemi-Vision
            </motion.h1>
          )}
        </AnimatePresence>
        <motion.p 
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3, duration: 0.8 }}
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
