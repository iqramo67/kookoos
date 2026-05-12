import { Link } from "@tanstack/react-router";
import { Phone } from "lucide-react";
import logo from "@/assets/logo.png";

export function SiteHeader() {
  return (
    <header className="fixed top-0 inset-x-0 z-50 backdrop-blur-md bg-background/85 border-b border-border">
      <div className="max-w-7xl mx-auto px-6 h-20 flex items-center justify-between">
        <Link to="/" className="flex items-center gap-3">
          <img src={logo} alt="Kookoos Fried Chicken Tanzania" width={56} height={56} className="h-12 w-12 rounded-full object-cover" />
          <span className="text-xs uppercase tracking-widest text-muted-foreground hidden sm:inline">Tanzania</span>
        </Link>
        <nav className="hidden md:flex items-center gap-8 text-sm font-semibold">
          <a href="#menu" className="hover:text-primary transition-colors">Menu</a>
          <a href="#deals" className="hover:text-primary transition-colors">Deals</a>
          <a href="#locations" className="hover:text-primary transition-colors">Locations</a>
          <a href="#about" className="hover:text-primary transition-colors">About</a>
        </nav>
        <a
          href="tel:+255750950918"
          className="inline-flex items-center gap-2 rounded-full bg-primary text-primary-foreground px-4 py-2 text-sm font-bold hover:opacity-90 transition shadow-md"
        >
          <Phone className="h-4 w-4" /> Order Now
        </a>
      </div>
    </header>
  );
}
