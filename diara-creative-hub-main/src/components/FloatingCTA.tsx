import { Link } from "react-router-dom";
import { Calendar, MessageCircle, Wrench } from "lucide-react";

const FloatingCTA = () => (
  <div className="hidden lg:flex fixed right-0 top-1/2 -translate-y-1/2 z-40 flex-col gap-3">
    <Link
      to="/contact"
      className="flex items-center gap-2 bg-primary text-primary-foreground px-5 py-3 rounded-l-lg font-semibold text-sm shadow-lg hover:pr-7 transition-all"
    >
      <Calendar size={16} /> Bookings
    </Link>
    <Link
      to="/contact"
      className="flex items-center gap-2 bg-primary text-primary-foreground px-5 py-3 rounded-l-lg font-semibold text-sm shadow-lg hover:pr-7 transition-all"
    >
      <MessageCircle size={16} /> Enquiry
    </Link>
    <Link
      to="/services"
      className="flex items-center gap-2 bg-primary text-primary-foreground px-5 py-3 rounded-l-lg font-semibold text-sm shadow-lg hover:pr-7 transition-all"
    >
      <Wrench size={16} /> Services
    </Link>
  </div>
);

export default FloatingCTA;
