
import Link from "next/link";
import { Plane, Mail, Phone, MapPin, Globe, Facebook, Instagram, Linkedin, Twitter } from "lucide-react";

export function Footer() {
  return (
    <footer className="bg-foreground text-background">
      <div className="container mx-auto px-4 py-16 sm:px-6">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12">
          {/* Company Info */}
          <div className="space-y-6">
            <Link href="/" className="flex items-center gap-2">
              <Plane className="h-8 w-8 text-accent" />
              <div className="flex flex-col">
                <span className="text-xl font-bold tracking-tight text-white">Tourist DMC</span>
                <span className="text-[10px] uppercase tracking-widest text-accent/80">Quadrant Group LLP</span>
              </div>
            </Link>
            <p className="text-muted-foreground text-sm leading-relaxed">
              Premier Destination Management Company specializing in high-value B2B travel solutions for Kerala. Your trusted boots on the ground in God's Own Country.
            </p>
            <div className="flex gap-4">
              <a href="#" className="p-2 bg-white/5 rounded-full hover:bg-accent hover:text-white transition-colors"><Facebook className="h-4 w-4" /></a>
              <a href="#" className="p-2 bg-white/5 rounded-full hover:bg-accent hover:text-white transition-colors"><Instagram className="h-4 w-4" /></a>
              <a href="#" className="p-2 bg-white/5 rounded-full hover:bg-accent hover:text-white transition-colors"><Linkedin className="h-4 w-4" /></a>
              <a href="#" className="p-2 bg-white/5 rounded-full hover:bg-accent hover:text-white transition-colors"><Twitter className="h-4 w-4" /></a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="text-white font-bold mb-6 text-lg">Quick Links</h4>
            <ul className="space-y-4 text-sm text-muted-foreground">
              <li><Link href="/about" className="hover:text-accent transition-colors">Our Profile</Link></li>
              <li><Link href="/services" className="hover:text-accent transition-colors">B2B Services</Link></li>
              <li><Link href="/destinations" className="hover:text-accent transition-colors">Kerala Destinations</Link></li>
              <li><Link href="/partnership" className="hover:text-accent transition-colors">Partner Benefits</Link></li>
              <li><Link href="/gallery" className="hover:text-accent transition-colors">Media Gallery</Link></li>
            </ul>
          </div>

          {/* Services */}
          <div>
            <h4 className="text-white font-bold mb-6 text-lg">Our Specializations</h4>
            <ul className="space-y-4 text-sm text-muted-foreground">
              <li className="hover:text-accent transition-colors cursor-pointer">Wholesale Kerala Packages</li>
              <li className="hover:text-accent transition-colors cursor-pointer">White-Label Support</li>
              <li className="hover:text-accent transition-colors cursor-pointer">MICE & Corporate Offsites</li>
              <li className="hover:text-accent transition-colors cursor-pointer">Tailor-Made FIT Tours</li>
              <li className="hover:text-accent transition-colors cursor-pointer">Premium Houseboat Ops</li>
            </ul>
          </div>

          {/* Contact */}
          <div className="space-y-4">
            <h4 className="text-white font-bold mb-6 text-lg">Get in Touch</h4>
            <div className="flex gap-3 text-sm text-muted-foreground">
              <MapPin className="h-5 w-5 shrink-0 text-accent" />
              <span>Door No: 66/1909, T A B Road, Kochi-682018, Kerala</span>
            </div>
            <div className="flex gap-3 text-sm text-muted-foreground">
              <Phone className="h-5 w-5 shrink-0 text-accent" />
              <div className="flex flex-col">
                <span>09809700000 / 09605566677</span>
                <span>09562719729 / 09946290807</span>
              </div>
            </div>
            <div className="flex gap-3 text-sm text-muted-foreground">
              <Mail className="h-5 w-5 shrink-0 text-accent" />
              <span>mail@touristdmc.com</span>
            </div>
            <div className="flex gap-3 text-sm text-muted-foreground">
              <Globe className="h-5 w-5 shrink-0 text-accent" />
              <span>www.touristdmc.com</span>
            </div>
          </div>
        </div>

        <div className="mt-16 pt-8 border-t border-white/10 flex flex-col md:flex-row justify-between items-center gap-4 text-xs text-muted-foreground">
          <p>© {new Date().getFullYear()} Quadrant Group LLP. All Rights Reserved.</p>
          <p>GSTIN: 32AABFQ4168J1Z8</p>
          <div className="flex gap-6">
            <Link href="#" className="hover:text-white">Privacy Policy</Link>
            <Link href="#" className="hover:text-white">Terms of Service</Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
