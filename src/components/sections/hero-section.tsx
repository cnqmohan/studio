import { cn } from "@/lib/utils";
import Logo from "@/components/logo";
import { ArrowDown } from "lucide-react";

export default function HeroSection({ isScrolled }: { isScrolled: boolean }) {
  return (
    <section
      id="hero"
      className="relative flex flex-col items-center justify-center min-h-screen text-center px-4"
    >
      <div className="flex flex-col items-center justify-center">
        <Logo className="h-24 w-24 md:h-32 md:w-32 text-primary mb-6 animate-fade-in-slow" />
        <h1
          className={cn(
            "font-headline text-5xl md:text-7xl font-bold text-foreground transition-all duration-500 ease-in-out",
            isScrolled
              ? "opacity-0 -translate-y-4"
              : "opacity-100 translate-y-0"
          )}
        >
          Fraemi-Vision
        </h1>
        <p className="mt-4 text-lg md:text-xl text-foreground/70 max-w-2xl animate-fade-in-slow delay-300">
          Crafting digital experiences that captivate and inspire.
        </p>
      </div>
      <div className="absolute bottom-10 animate-bounce">
        <a href="#about" aria-label="Scroll to about section">
          <ArrowDown className="h-6 w-6 text-foreground/50" />
        </a>
      </div>
    </section>
  );
}
