import { Link } from "react-router-dom";
import { services } from "@/data/services";
import { ArrowRight } from "lucide-react";
import PageBanner from "@/components/PageBanner";

const Services = () => (
  <>
    <PageBanner
      title="Our Services"
      breadcrumbs={[
        { label: "Home", path: "/" },
        { label: "Services" },
      ]}
    />

    <section className="section-padding bg-background">
      <div className="container-wide">
        <p className="text-muted-foreground text-lg max-w-2xl mx-auto text-center mb-14">
          End-to-end creative solutions from concept to final delivery.
        </p>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {services.map((service) => (
            <div
              key={service.title}
              className="bg-card border border-border rounded-lg p-10 hover:shadow-lg hover:border-primary/20 transition-all duration-300 group"
            >
              <div className="w-16 h-16 mb-6 rounded-lg bg-primary/10 flex items-center justify-center text-primary group-hover:bg-primary group-hover:text-primary-foreground transition-all duration-300">
                <service.icon size={30} />
              </div>
              <h3 className="font-display text-2xl font-bold text-foreground mb-4">{service.title}</h3>
              <p className="text-muted-foreground leading-relaxed mb-6">{service.description}</p>
              <ul className="space-y-2 mb-8">
                {service.features.map((f) => (
                  <li key={f} className="flex items-center gap-2 text-sm text-muted-foreground">
                    <div className="w-1.5 h-1.5 rounded-full bg-primary" />
                    {f}
                  </li>
                ))}
              </ul>
              <Link
                to="/contact"
                className="inline-flex items-center gap-2 text-primary font-semibold text-sm hover:gap-3 transition-all"
              >
                Get a Quote <ArrowRight size={16} />
              </Link>
            </div>
          ))}
        </div>
      </div>
    </section>
  </>
);

export default Services;
