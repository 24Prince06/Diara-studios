export interface Project {
  id: string;
  title: string;
  category: string;
  thumbnail: string;
  description: string;
  tools: string[];
  artist: string;
  role: string;
}

export const categories = ["All", "Graphic Design", "VFX", "3D", "Motion Graphics", "Branding"] as const;

export const projects: Project[] = [
  {
    id: "cosmic-odyssey",
    title: "Cosmic Odyssey",
    category: "VFX",
    thumbnail: "https://images.unsplash.com/photo-1534996858221-380b92700493?w=800&q=80",
    description: "A breathtaking VFX sequence featuring deep-space environments with volumetric nebulae, particle simulations, and photorealistic planet renders for an indie sci-fi short film.",
    tools: ["After Effects", "Premiere Pro", "Photoshop"],
    artist: "Raj",
    role: "VFX Artist & Compositor",
  },
  {
    id: "neon-pulse",
    title: "Neon Pulse",
    category: "Motion Graphics",
    thumbnail: "https://images.unsplash.com/photo-1550745165-9bc0b252726f?w=800&q=80",
    description: "Dynamic motion graphics package for a music festival brand, featuring kinetic typography, glitch transitions, and reactive audio-driven animations.",
    tools: ["After Effects", "Illustrator", "Media Encoder"],
    artist: "Shruti",
    role: "Motion Designer & Animator",
  },
  {
    id: "aurora-brand",
    title: "Aurora Branding",
    category: "Branding",
    thumbnail: "https://images.unsplash.com/photo-1561070791-2526d30994b5?w=800&q=80",
    description: "Complete brand identity system for a luxury wellness brand — logo suite, color palette, typography guidelines, stationery, and digital assets.",
    tools: ["Illustrator", "Photoshop", "Canva"],
    artist: "Shruti",
    role: "Graphic Designer",
  },
  {
    id: "mech-warrior",
    title: "Mech Warrior",
    category: "3D",
    thumbnail: "https://images.unsplash.com/photo-1620641788421-7a1c342ea42e?w=800&q=80",
    description: "High-poly 3D mech character with PBR texturing, rigging, and turntable animation for a game studio pitch deck.",
    tools: ["Photoshop", "After Effects"],
    artist: "Raj",
    role: "3D Artist & Texture Painter",
  },
  {
    id: "minimalist-editorial",
    title: "Minimalist Editorial",
    category: "Graphic Design",
    thumbnail: "https://images.unsplash.com/photo-1558618666-fcd25c85f82e?w=800&q=80",
    description: "Clean editorial layout design for a premium lifestyle magazine, featuring Swiss-inspired grid systems and refined typography.",
    tools: ["Photoshop", "Illustrator", "Lightroom"],
    artist: "Shruti",
    role: "Graphic Designer",
  },
  {
    id: "dream-sequence",
    title: "Dream Sequence",
    category: "VFX",
    thumbnail: "https://images.unsplash.com/photo-1518709268805-4e9042af9f23?w=800&q=80",
    description: "Surreal dream sequence compositing for a short film — morphing environments, color grading, and seamless transitions between reality and fantasy.",
    tools: ["After Effects", "Premiere Pro", "Photoshop"],
    artist: "Raj",
    role: "VFX Artist & Colorist",
  },
];

export const testimonials = [
  {
    name: "Arjun Mehta",
    role: "Director, Nebula Films",
    text: "DIARA Studios transformed our vision into something beyond what we imagined. Their VFX work is world-class.",
  },
  {
    name: "Priya Sharma",
    role: "Founder, Lumina Wellness",
    text: "The branding they created perfectly captures our essence. Every detail was thoughtful and beautifully executed.",
  },
  {
    name: "Vikram Rao",
    role: "Creative Head, Pulse Media",
    text: "Incredible motion graphics that elevated our entire campaign. Fast, professional, and endlessly creative.",
  },
];
