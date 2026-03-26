import { HERO_CONTENT } from "@/lib/constants";
import { ChevronDown } from "lucide-react";

export default function Hero() {
  return (
    <section className="relative min-h-screen flex items-center justify-center bg-gradient-to-br from-purple-dark via-purple to-purple-light overflow-hidden">
      {/* Decorative elements */}
      <div className="absolute inset-0 opacity-10">
        <div className="absolute top-20 left-10 w-72 h-72 bg-gold rounded-full blur-3xl" />
        <div className="absolute bottom-20 right-10 w-96 h-96 bg-gold rounded-full blur-3xl" />
      </div>

      <div className="relative z-10 text-center px-6 max-w-4xl mx-auto">
        {/* Badge */}
        <div className="inline-block mb-8 px-6 py-2 border border-gold/50 rounded-full">
          <span className="text-gold text-sm font-semibold tracking-wide">
            {HERO_CONTENT.badge}
          </span>
        </div>

        <h1 className="text-4xl sm:text-5xl md:text-7xl font-serif font-bold text-white mb-6 leading-tight">
          {HERO_CONTENT.tagline}
        </h1>

        <p className="text-lg md:text-xl text-white/80 max-w-2xl mx-auto mb-10 leading-relaxed">
          {HERO_CONTENT.subtitle}
        </p>

        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <a
            href="#about"
            className="bg-gold hover:bg-gold-dark text-white px-8 py-3 rounded-full font-semibold transition-colors"
          >
            Learn More
          </a>
          <a
            href="#donate"
            className="border-2 border-white/30 hover:border-white text-white px-8 py-3 rounded-full font-semibold transition-colors"
          >
            Support Our Mission
          </a>
        </div>
      </div>

      {/* Scroll indicator */}
      <a
        href="#about"
        className="absolute bottom-8 left-1/2 -translate-x-1/2 text-white/50 hover:text-white transition-colors animate-bounce"
        aria-label="Scroll to content"
      >
        <ChevronDown size={32} />
      </a>
    </section>
  );
}
