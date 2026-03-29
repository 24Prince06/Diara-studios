import { useParams, Link } from "react-router-dom";
import { projects } from "@/data/projects";
import { ArrowLeft } from "lucide-react";
import PageBanner from "@/components/PageBanner";

const ProjectDetail = () => {
  const { id } = useParams();
  const project = projects.find((p) => p.id === id);

  if (!project) {
    return (
      <div className="py-28 text-center container-wide px-4">
        <h1 className="font-display text-3xl font-bold text-foreground mb-4">Project Not Found</h1>
        <Link to="/portfolio" className="text-primary hover:underline">Back to Portfolio</Link>
      </div>
    );
  }

  return (
    <>
      <PageBanner
        title={project.title}
        breadcrumbs={[
          { label: "Home", path: "/" },
          { label: "Portfolio", path: "/portfolio" },
          { label: project.title },
        ]}
      />

      <section className="section-padding bg-background">
        <div className="container-wide">
          <Link to="/portfolio" className="inline-flex items-center gap-2 text-muted-foreground hover:text-primary transition-colors mb-8 text-sm">
            <ArrowLeft size={16} /> Back to Portfolio
          </Link>

          <div className="rounded-lg overflow-hidden mb-10 border border-border">
            <img src={project.thumbnail} alt={project.title} className="w-full h-[50vh] object-cover" />
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-10">
            <div className="lg:col-span-2">
              <span className="text-xs font-semibold px-3 py-1 rounded bg-primary/10 text-primary">{project.category}</span>
              <h2 className="font-display text-2xl md:text-4xl font-bold text-foreground mt-4 mb-6">{project.title}</h2>
              <p className="text-muted-foreground leading-relaxed text-lg">{project.description}</p>
            </div>
            <div className="space-y-6">
              <div className="bg-card border border-border rounded-lg p-6">
                <h3 className="font-display font-semibold text-foreground mb-3">Artist</h3>
                <p className="text-foreground">{project.artist}</p>
                <p className="text-sm text-muted-foreground">{project.role}</p>
              </div>
              <div className="bg-card border border-border rounded-lg p-6">
                <h3 className="font-display font-semibold text-foreground mb-3">Tools Used</h3>
                <div className="flex flex-wrap gap-2">
                  {project.tools.map((tool) => (
                    <span key={tool} className="text-xs px-3 py-1 rounded bg-secondary text-muted-foreground">{tool}</span>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
};

export default ProjectDetail;
