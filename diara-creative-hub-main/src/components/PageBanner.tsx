import { Link } from "react-router-dom";
import { ChevronRight } from "lucide-react";

interface PageBannerProps {
  title: string;
  breadcrumbs: { label: string; path?: string }[];
}

const PageBanner = ({ title, breadcrumbs }: PageBannerProps) => (
  <div className="page-banner">
    <h1 className="font-display text-3xl md:text-5xl font-bold mb-4">{title}</h1>
    <nav className="flex items-center justify-center gap-2 text-sm text-banner-foreground/70">
      {breadcrumbs.map((crumb, i) => (
        <span key={i} className="flex items-center gap-2">
          {i > 0 && <ChevronRight size={14} className="text-primary" />}
          {crumb.path ? (
            <Link to={crumb.path} className="hover:text-primary transition-colors">
              {crumb.label}
            </Link>
          ) : (
            <span className="text-banner-foreground">{crumb.label}</span>
          )}
        </span>
      ))}
    </nav>
  </div>
);

export default PageBanner;
