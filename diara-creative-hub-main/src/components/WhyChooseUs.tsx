import { Shield, Clock, Lightbulb, Award } from "lucide-react";

const reasons = [
  { icon: Award, title: "Premium Quality", desc: "Every pixel crafted to cinematic perfection." },
  { icon: Lightbulb, title: "Creative Vision", desc: "Bold ideas that push creative boundaries." },
  { icon: Clock, title: "On-Time Delivery", desc: "Professional timelines you can count on." },
  { icon: Shield, title: "Client-First", desc: "Your vision, elevated by our expertise." },
];

const WhyChooseUs = () => (
  <section className="section-padding bg-[hsl(var(--header-bg))] text-white">
    <div className="container-wide">
      <div className="text-center mb-14">
        <p className="text-primary font-semibold tracking-widest uppercase text-sm mb-2">Why Us</p>
        <h2 className="font-display text-3xl md:text-4xl font-bold">Why Choose DIARA Studios</h2>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        {reasons.map((r) => (
          <div
            key={r.title}
            className="text-center p-8 rounded-lg border border-white/10 hover:border-primary/40 transition-colors duration-300"
          >
            <div className="w-14 h-14 mx-auto mb-5 rounded-lg bg-primary/20 flex items-center justify-center text-primary">
              <r.icon size={26} />
            </div>
            <h3 className="font-display font-semibold text-lg mb-2">{r.title}</h3>
            <p className="text-white/60 text-sm">{r.desc}</p>
          </div>
        ))}
      </div>
    </div>
  </section>
);

export default WhyChooseUs;
