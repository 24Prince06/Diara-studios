import { useState } from "react";
import { Link } from "react-router-dom";
import { projects, categories } from "@/data/projects";
import { ArrowUpRight } from "lucide-react";
import PageBanner from "@/components/PageBanner";

const Portfolio = () => {
  const [active, setActive] = useState("All");
  const filtered = active === "All" ? projects : projects.filter((p) => p.category === active);

  return (
    <>
      <PageBanner
        title="Portfolio"
        breadcrumbs={[
          { label: "Home", path: "/" },
          { label: "Portfolio" },
        ]}
      />

      <section className="section-padding bg-background">
        <div className="container-wide">
          <div className="flex flex-col lg:flex-row gap-10">
            {/* Sidebar */}
            <aside className="lg:w-64 shrink-0">
              <h3 className="font-display text-lg font-bold text-primary mb-4">Our Work</h3>
              <nav className="space-y-1">
                {categories.map((cat) => (
                  <button
                    key={cat}
                    onClick={() => setActive(cat)}
                    className={`w-full text-left ${active === cat ? "sidebar-link-active" : "sidebar-link"}`}
                  >
                    {cat}
                  </button>
                ))}
              </nav>
            </aside>

            {/* Grid */}
            <div className="flex-1">
              <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6">
                {filtered.map((project) => (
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
                      <div className="absolute inset-0 bg-foreground/50 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center">
                        <div className="w-10 h-10 rounded-full bg-primary flex items-center justify-center text-primary-foreground">
                          <ArrowUpRight size={18} />
                        </div>
                      </div>
                    </div>
                    <div className="p-4">
                      <span className="text-xs font-medium text-primary">{project.category}</span>
                      <h3 className="font-display font-semibold text-foreground mt-1">{project.title}</h3>
                    </div>
                  </Link>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
};

export default Portfolio;
