import Link from "next/link";
import { Globe, Mail, Phone, MapPin, Facebook, Instagram, Linkedin, Twitter } from "lucide-react";

export function Footer() {
  return (
    <footer className="bg-primary text-primary-foreground border-t border-white/10">
      <div className="container mx-auto px-4 py-20 sm:px-6">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-16">
          {/* Company Info */}
          <div className="space-y-8">
            <Link href="/" className="flex items-center gap-3">
               <div className="h-10 w-10 bg-white rounded-xl flex items-center justify-center">
                <Globe className="h-6 w-6 text-primary" />
              </div>
              <div className="flex flex-col">
                <span className="text-xl font-black tracking-tighter text-white">TOURIST <span className="text-accent">DMC</span></span>
                <span className="text-[9px] font-bold uppercase tracking-[0.2em] text-accent">Quadrant Group LLP</span>
              </div>
            </Link>
            <p className="text-primary-foreground/80 text-sm leading-relaxed font-medium">
              Premier Destination Management Company specializing in eco-conscious B2B travel solutions for Kerala. Your trusted boots on the ground in God's Own Country.
            </p>
            <div className="flex gap-4">
              {[Facebook, Instagram, Linkedin, Twitter].map((Icon, i) => (
                <a key={i} href="#" className="p-3 bg-white/10 rounded-2xl hover:bg-accent hover:text-white transition-all transform hover:-translate-y-1">
                  <Icon className="h-5 w-5" />
                </a>
              ))}
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="text-white font-black mb-8 text-lg uppercase tracking-widest">Quick Links</h4>
            <ul className="space-y-4 text-sm font-semibold">
              <li><Link href="/about" className="text-primary-foreground/80 hover:text-accent transition-colors">Our Profile</Link></li>
              <li><Link href="/services" className="text-primary-foreground/80 hover:text-accent transition-colors">B2B Services</Link></li>
              <li><Link href="/destinations" className="text-primary-foreground/80 hover:text-accent transition-colors">Kerala Destinations</Link></li>
              <li><Link href="/partnership" className="text-primary-foreground/80 hover:text-accent transition-colors">Partner Benefits</Link></li>
              <li><Link href="/gallery" className="text-primary-foreground/80 hover:text-accent transition-colors">Media Gallery</Link></li>
            </ul>
          </div>

          {/* Specializations */}
          <div>
            <h4 className="text-white font-black mb-8 text-lg uppercase tracking-widest">Expertise</h4>
            <ul className="space-y-4 text-sm font-semibold text-primary-foreground/80">
              <li className="hover:text-accent transition-colors cursor-pointer flex items-center gap-2">
                <div className="h-1.5 w-1.5 rounded-full bg-accent" /> Wholesale Packages
              </li>
              <li className="hover:text-accent transition-colors cursor-pointer flex items-center gap-2">
                <div className="h-1.5 w-1.5 rounded-full bg-accent" /> White-Label Support
              </li>
              <li className="hover:text-accent transition-colors cursor-pointer flex items-center gap-2">
                <div className="h-1.5 w-1.5 rounded-full bg-accent" /> Eco-Tourism Routes
              </li>
              <li className="hover:text-accent transition-colors cursor-pointer flex items-center gap-2">
                <div className="h-1.5 w-1.5 rounded-full bg-accent" /> MICE & Corporate
              </li>
              <li className="hover:text-accent transition-colors cursor-pointer flex items-center gap-2">
                <div className="h-1.5 w-1.5 rounded-full bg-accent" /> Premium Houseboats
              </li>
            </ul>
          </div>

          {/* Contact */}
          <div className="space-y-6">
            <h4 className="text-white font-black mb-8 text-lg uppercase tracking-widest">Get in Touch</h4>
            <div className="flex gap-4 text-sm font-semibold text-primary-foreground/80">
              <MapPin className="h-6 w-6 shrink-0 text-accent" />
              <span>Door No: 66/1909, T A B Road, Kochi-682018, Kerala</span>
            </div>
            <div className="flex gap-4 text-sm font-semibold text-primary-foreground/80">
              <Phone className="h-6 w-6 shrink-0 text-accent" />
              <div className="flex flex-col">
                <span>09809700000 / 09605566677</span>
              </div>
            </div>
            <div className="flex gap-4 text-sm font-semibold text-primary-foreground/80">
              <Mail className="h-6 w-6 shrink-0 text-accent" />
              <span>mail@touristdmc.com</span>
            </div>
          </div>
        </div>

        <div className="mt-20 pt-10 border-t border-white/10 flex flex-col md:flex-row justify-between items-center gap-6 text-xs font-bold text-primary-foreground/50 uppercase tracking-widest">
          <p>© {new Date().getFullYear()} Quadrant Group LLP. All Rights Reserved.</p>
          <div className="flex gap-8">
            <Link href="#" className="hover:text-white">Privacy Policy</Link>
            <Link href="#" className="hover:text-white">Terms of Service</Link>
          </div>
        </div>
      </div>
    </footer>
  );
}