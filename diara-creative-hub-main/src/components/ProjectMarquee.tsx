import { projects } from "@/data/projects";

const ProjectMarquee = () => (
  <section className="py-10 overflow-hidden bg-secondary">
    <div className="relative">
      <div className="flex animate-marquee gap-4">
        {[...projects, ...projects].map((project, i) => (
          <div
            key={`${project.id}-${i}`}
            className="flex-shrink-0 w-64 md:w-80 rounded-lg overflow-hidden group"
          >
            <div className="relative aspect-video overflow-hidden rounded-lg">
              <img
                src={project.thumbnail}
                alt={project.title}
                className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                loading="lazy"
              />
              <div className="absolute inset-0 bg-foreground/50 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-end p-3">
                <div>
                  <p className="text-white font-display font-semibold text-sm">{project.title}</p>
                  <p className="text-white/70 text-xs">{project.category}</p>
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  </section>
);

export default ProjectMarquee;
