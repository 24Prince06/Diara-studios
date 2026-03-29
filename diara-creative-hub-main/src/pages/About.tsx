import PageBanner from "@/components/PageBanner";

const tools = [
  "Photoshop", "Illustrator", "After Effects", "Premiere Pro",
  "Lightroom", "Canva", "Adobe Firefly", "Media Encoder",
];

const team = [
  {
    name: "Shruti",
    role: "Graphic Designer & 2D Animator",
    desc: "Shruti brings brands to life with elegant design systems, vibrant illustrations, and fluid 2D animations. Her eye for color and composition is unmatched.",
  },
  {
    name: "Raj",
    role: "Video Editor & VFX Artist",
    desc: "Raj is the cinematic force behind our VFX work — from compositing and color grading to seamless visual effects that push the boundaries of storytelling.",
  },
];

const About = () => (
  <>
    <PageBanner
      title="About DIARA Studios"
      breadcrumbs={[
        { label: "Home", path: "/" },
        { label: "About" },
      ]}
    />

    <section className="section-padding bg-background">
      <div className="container-wide">
        {/* Intro */}
        <div className="max-w-3xl mx-auto text-center mb-16">
          <p className="text-muted-foreground text-lg leading-relaxed">
            Born from a passion for cinematic storytelling and visual craft, DIARA Studios is a Bangalore-based creative powerhouse specializing in VFX, motion graphics, 3D art, and brand design. We believe every frame tells a story.
          </p>
        </div>

        {/* Mission & Vision */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-16">
          <div className="bg-card border border-border rounded-lg p-10">
            <h3 className="font-display text-2xl font-bold text-foreground mb-4">Our Mission</h3>
            <p className="text-muted-foreground leading-relaxed">
              To deliver world-class visual content that elevates brands, captivates audiences, and pushes the creative frontier — one frame at a time.
            </p>
          </div>
          <div className="bg-card border border-border rounded-lg p-10">
            <h3 className="font-display text-2xl font-bold text-foreground mb-4">Our Vision</h3>
            <p className="text-muted-foreground leading-relaxed">
              To become India's most sought-after creative studio, known for cinematic excellence, innovation, and an unwavering commitment to quality.
            </p>
          </div>
        </div>

        {/* Team */}
        <div className="mb-16">
          <h2 className="font-display text-3xl font-bold text-foreground text-center mb-10">The Team</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {team.map((member) => (
              <div
                key={member.name}
                className="bg-card border border-border rounded-lg p-10 hover:shadow-lg hover:border-primary/20 transition-all duration-300"
              >
                <div className="w-16 h-16 rounded-lg bg-primary/10 flex items-center justify-center text-primary font-display text-2xl font-bold mb-6">
                  {member.name[0]}
                </div>
                <h3 className="font-display text-xl font-bold text-foreground">{member.name}</h3>
                <p className="text-primary text-sm font-medium mb-4">{member.role}</p>
                <p className="text-muted-foreground leading-relaxed">{member.desc}</p>
              </div>
            ))}
          </div>
        </div>

        {/* Tools */}
        <div>
          <h2 className="font-display text-3xl font-bold text-foreground text-center mb-10">Our Tools</h2>
          <div className="flex flex-wrap justify-center gap-3">
            {tools.map((tool) => (
              <span key={tool} className="px-6 py-3 rounded-lg bg-card border border-border text-foreground font-medium text-sm hover:border-primary/30 transition-colors">
                {tool}
              </span>
            ))}
          </div>
        </div>
      </div>
    </section>
  </>
);

export default About;
