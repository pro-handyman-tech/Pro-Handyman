import { Wrench, Hammer, Phone, Mail, MapPin } from "lucide-react";

export function Footer() {
  return (
    <footer className="bg-primary text-primary-foreground py-16">
      <div className="container mx-auto px-4">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12">
          
          <div className="space-y-4">
            <h3 className="text-2xl font-bold font-display tracking-tight text-white">
              AGAPES<span className="text-secondary">.</span>
            </h3>
            <p className="text-primary-foreground/70 leading-relaxed">
              A Greenville Area Property Emendation Service LLC. Master craftsmanship with a mission. We provide top-tier home services to fund sliding-scale repairs for our elderly and disabled neighbors.
            </p>
          </div>

          <div>
            <h4 className="text-lg font-bold mb-6 text-white uppercase tracking-wider">Services</h4>
            <ul className="space-y-3 text-primary-foreground/70">
              <li><a href="#" className="hover:text-secondary transition-colors">Plumbing Repair</a></li>
              <li><a href="#" className="hover:text-secondary transition-colors">Electrical Work</a></li>
              <li><a href="#" className="hover:text-secondary transition-colors">HVAC Maintenance</a></li>
              <li><a href="#" className="hover:text-secondary transition-colors">Custom Carpentry</a></li>
              <li><a href="#" className="hover:text-secondary transition-colors">General Repairs</a></li>
            </ul>
          </div>

          <div>
            <h4 className="text-lg font-bold mb-6 text-white uppercase tracking-wider">Company</h4>
            <ul className="space-y-3 text-primary-foreground/70">
              <li><a href="#" className="hover:text-secondary transition-colors">About Us</a></li>
              <li><a href="#" className="hover:text-secondary transition-colors">Our Team</a></li>
              <li><a href="#" className="hover:text-secondary transition-colors">Testimonials</a></li>
              <li><a href="#" className="hover:text-secondary transition-colors">Careers</a></li>
              <li><a href="#" className="hover:text-secondary transition-colors">Privacy Policy</a></li>
            </ul>
          </div>

          <div>
            <h4 className="text-lg font-bold mb-6 text-white uppercase tracking-wider">Contact</h4>
            <ul className="space-y-4 text-primary-foreground/70">
              <li className="flex items-start gap-3">
                <MapPin className="h-5 w-5 text-secondary shrink-0" />
                <span>123 Craftsman Blvd,<br />Suite 400<br />Build City, ST 12345</span>
              </li>
              <li className="flex items-center gap-3">
                <Phone className="h-5 w-5 text-secondary shrink-0" />
                <span>(555) 123-4567</span>
              </li>
              <li className="flex items-center gap-3">
                <Mail className="h-5 w-5 text-secondary shrink-0" />
                <span>service@agapesllc.com</span>
              </li>
            </ul>
          </div>

        </div>

        <div className="border-t border-white/10 mt-12 pt-8 text-center text-primary-foreground/50 text-sm">
          <p>&copy; {new Date().getFullYear()} AGAPES LLC. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
}
