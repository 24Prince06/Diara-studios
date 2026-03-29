import { Link } from "react-router-dom";
import { ArrowRight, Play } from "lucide-react";
import heroBg from "@/assets/hero-bg.jpg";

const HeroSection = () => (
  <section className="relative min-h-[85vh] flex items-center overflow-hidden">
    {/* Background */}
    <div className="absolute inset-0">
      <img src={heroBg} alt="DIARA Studios" className="w-full h-full object-cover" />
      <div className="absolute inset-0 bg-gradient-to-r from-[hsl(220,25%,10%)]/90 via-[hsl(220,25%,10%)]/70 to-transparent" />
    </div>

    <div className="relative z-10 container-wide px-4 md:px-8 py-20">
      <div className="max-w-2xl">
        <p className="text-primary font-semibold tracking-widest uppercase text-sm mb-4">
          VFX · Motion Graphics · 3D · Design
        </p>
        <h1 className="font-display text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-bold text-white leading-[1.1] mb-6">
          Cinematic Visuals.
          <br />
          <span className="text-primary">Powerful Design.</span>
          <br />
          Limitless Imagination.
        </h1>
        <p className="text-white/70 text-lg md:text-xl leading-relaxed mb-10 max-w-xl">
          DIARA Studios — a creative studio crafting compelling visual stories through Graphic Design, VFX, 3D art, and motion graphics.
        </p>
        <div className="flex flex-col sm:flex-row items-start gap-4">
          <Link to="/portfolio" className="cta-button flex items-center gap-2">
            View Our Work <ArrowRight size={18} />
          </Link>
          <Link
            to="/contact"
            className="cta-button-outline border-white/30 text-white hover:bg-white hover:text-foreground flex items-center gap-2"
          >
            <Play size={18} /> Start a Project
          </Link>
        </div>
      </div>
    </div>
  </section>
);

export default HeroSection;
