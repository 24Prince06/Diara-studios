import { Link } from "react-router-dom";
import { services } from "@/data/services";
import { ArrowRight } from "lucide-react";

const ServicesSnapshot = () => (
  <section className="section-padding bg-background">
    <div className="container-wide">
      <div className="text-center mb-14">
        <p className="text-primary font-semibold tracking-widest uppercase text-sm mb-2">What We Do</p>
        <h2 className="font-display text-3xl md:text-4xl font-bold text-foreground">Our Services</h2>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {services.map((service) => (
          <div
            key={service.title}
            className="bg-card border border-border rounded-lg p-8 text-center hover:shadow-lg hover:border-primary/30 transition-all duration-300 group"
          >
            <div className="w-14 h-14 mx-auto mb-5 rounded-lg bg-primary/10 flex items-center justify-center text-primary group-hover:bg-primary group-hover:text-primary-foreground transition-all duration-300">
              <service.icon size={26} />
            </div>
            <h3 className="font-display text-lg font-semibold text-foreground mb-3">{service.title}</h3>
            <p className="text-muted-foreground text-sm leading-relaxed mb-4">{service.description.slice(0, 90)}...</p>
            <Link to="/services" className="text-primary text-sm font-semibold inline-flex items-center gap-1 hover:gap-2 transition-all">
              Learn More <ArrowRight size={14} />
            </Link>
          </div>
        ))}
      </div>
    </div>
  </section>
);

export default ServicesSnapshot;
