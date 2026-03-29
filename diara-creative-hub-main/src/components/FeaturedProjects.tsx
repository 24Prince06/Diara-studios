import { Link } from "react-router-dom";
import { projects } from "@/data/projects";
import { ArrowUpRight } from "lucide-react";

const FeaturedProjects = () => (
  <section className="section-padding bg-secondary">
    <div className="container-wide">
      <div className="text-center mb-14">
        <p className="text-primary font-semibold tracking-widest uppercase text-sm mb-2">Portfolio</p>
        <h2 className="font-display text-3xl md:text-4xl font-bold text-foreground">Featured Projects</h2>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {projects.slice(0, 6).map((project) => (
          <Link
            key={project.id}
            to={`/portfolio/${project.id}`}
            className="group block rounded-lg overflow-hidden bg-card border border-border hover:shadow-xl hover:border-primary/20 transition-all duration-300"
          >
            <div className="relative aspect-[4/3] overflow-hidden">
              <img
                src={project.thumbnail}
                alt={project.title}
                className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                loading="lazy"
              />
              <div className="absolute inset-0 bg-foreground/60 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center">
                <div className="w-12 h-12 rounded-full bg-primary flex items-center justify-center text-primary-foreground">
                  <ArrowUpRight size={20} />
                </div>
              </div>
            </div>
            <div className="p-5">
              <span className="text-xs font-medium px-3 py-1 rounded-full bg-primary/10 text-primary">{project.category}</span>
              <h3 className="font-display font-semibold text-foreground text-lg mt-3">{project.title}</h3>
            </div>
          </Link>
        ))}
      </div>

      <div className="text-center mt-12">
        <Link to="/portfolio" className="cta-button-outline inline-flex items-center gap-2">
          View All Projects
        </Link>
      </div>
    </div>
  </section>
);

export default FeaturedProjects;
