import { Link } from "react-router-dom";
import { ArrowRight } from "lucide-react";

const CTAStrip = () => (
  <section className="bg-primary py-16 md:py-20">
    <div className="container-wide px-4 md:px-8 text-center">
      <h2 className="font-display text-3xl md:text-4xl font-bold text-primary-foreground mb-4">
        Ready to Create Something Extraordinary?
      </h2>
      <p className="text-primary-foreground/80 text-lg max-w-xl mx-auto mb-8">
        Let's bring your vision to life with cinematic visuals and powerful design.
      </p>
      <Link
        to="/contact"
        className="inline-flex items-center gap-2 px-8 py-4 rounded-lg bg-white text-foreground font-semibold hover:bg-white/90 transition-colors"
      >
        Start Your Project <ArrowRight size={18} />
      </Link>
    </div>
  </section>
);

export default CTAStrip;
