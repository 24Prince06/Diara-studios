import { testimonials } from "@/data/projects";
import { Quote } from "lucide-react";

const Testimonials = () => (
  <section className="section-padding bg-background">
    <div className="container-wide">
      <div className="text-center mb-14">
        <p className="text-primary font-semibold tracking-widest uppercase text-sm mb-2">Testimonials</p>
        <h2 className="font-display text-3xl md:text-4xl font-bold text-foreground">What Clients Say</h2>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {testimonials.map((t, i) => (
          <div
            key={i}
            className="bg-card border border-border rounded-lg p-8 hover:shadow-lg hover:border-primary/20 transition-all duration-300"
          >
            <Quote size={28} className="text-primary/30 mb-4" />
            <p className="text-foreground/80 leading-relaxed mb-6 italic">"{t.text}"</p>
            <div>
              <p className="font-display font-semibold text-foreground">{t.name}</p>
              <p className="text-muted-foreground text-sm">{t.role}</p>
            </div>
          </div>
        ))}
      </div>
    </div>
  </section>
);

export default Testimonials;
