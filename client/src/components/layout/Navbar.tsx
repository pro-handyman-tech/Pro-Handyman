import { Link } from "wouter";
import { Button } from "@/components/ui/button";
import { Phone } from "lucide-react";

export function Navbar() {
  return (
    <nav className="sticky top-0 z-50 w-full border-b bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
      <div className="container mx-auto flex h-20 items-center justify-between px-4">
        <Link href="/">
          <a className="flex items-center gap-2">
            <span className="font-display text-3xl font-bold tracking-tighter text-primary">
              AGAPE SERVICE<span className="text-secondary">.</span>
            </span>
          </a>
        </Link>

        <div className="hidden md:flex items-center gap-8 font-medium">
          <a href="#services" className="text-foreground/80 hover:text-primary transition-colors">Services</a>
          <a href="#about" className="text-foreground/80 hover:text-primary transition-colors">About</a>
          <a href="#reviews" className="text-foreground/80 hover:text-primary transition-colors">Reviews</a>
        </div>

        <div className="flex items-center gap-4">
          <Button variant="default" size="lg" className="bg-secondary text-secondary-foreground hover:bg-secondary/90 font-bold uppercase tracking-wide hidden sm:flex">
            <Phone className="mr-2 h-4 w-4" />
            (555) 123-4567
          </Button>
        </div>
      </div>
    </nav>
  );
}
