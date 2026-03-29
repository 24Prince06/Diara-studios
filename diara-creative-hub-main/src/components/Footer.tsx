import { Link } from "react-router-dom";
import { Instagram, Linkedin, Mail } from "lucide-react";

const Footer = () => (
  <footer className="bg-[hsl(var(--header-bg))] text-white/80">
    <div className="container-wide section-padding">
      <div className="grid grid-cols-1 md:grid-cols-4 gap-12 md:gap-8">
        <div className="md:col-span-2">
          <h3 className="font-display text-2xl font-bold text-white mb-4">
            DIARA <span className="text-primary">Studios</span> & Co.
          </h3>
          <p className="text-white/50 max-w-md leading-relaxed">
            Cinematic visuals, powerful design, and limitless imagination. We craft compelling visual stories from Bangalore to the world.
          </p>
        </div>
        <div>
          <h4 className="font-display text-sm font-semibold text-white uppercase tracking-widest mb-4">Navigate</h4>
          <ul className="space-y-2">
            {["Portfolio", "Services", "About", "Contact"].map((link) => (
              <li key={link}>
                <Link to={`/${link.toLowerCase()}`} className="text-sm text-white/50 hover:text-primary transition-colors">
                  {link}
                </Link>
              </li>
            ))}
          </ul>
        </div>
        <div>
          <h4 className="font-display text-sm font-semibold text-white uppercase tracking-widest mb-4">Connect</h4>
          <div className="flex gap-4">
            <a href="https://instagram.com" target="_blank" rel="noopener noreferrer" className="p-2 rounded-lg bg-white/10 hover:bg-primary/30 hover:text-primary transition-all">
              <Instagram size={18} />
            </a>
            <a href="https://linkedin.com" target="_blank" rel="noopener noreferrer" className="p-2 rounded-lg bg-white/10 hover:bg-primary/30 hover:text-primary transition-all">
              <Linkedin size={18} />
            </a>
            <a href="mailto:diara.studios@gmail.com" className="p-2 rounded-lg bg-white/10 hover:bg-primary/30 hover:text-primary transition-all">
              <Mail size={18} />
            </a>
          </div>
          <p className="mt-4 text-sm text-white/50">diara.studios@gmail.com</p>
          <p className="text-sm text-white/50">Bangalore, India</p>
        </div>
      </div>
      <div className="mt-16 pt-8 border-t border-white/10 text-center text-sm text-white/30">
        © {new Date().getFullYear()} DIARA Studios & Co. All rights reserved.
      </div>
    </div>
  </footer>
);

export default Footer;
