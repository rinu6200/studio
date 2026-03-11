"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { cn } from "@/lib/utils";
import { Button } from "@/components/ui/button";
import { Menu, X, Globe } from "lucide-react";
import { useState } from "react";

const NAV_LINKS = [
  { href: "/", label: "Home" },
  { href: "/about", label: "About" },
  { href: "/services", label: "Services" },
  { href: "/destinations", label: "Destinations" },
  { href: "/gallery", label: "Gallery" },
  { href: "/partnership", label: "Partnership" },
  { href: "/contact", label: "Contact" },
];

export function Header() {
  const pathname = usePathname();
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 w-full border-b bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
      <div className="container mx-auto flex h-20 items-center justify-between px-4 sm:px-6">
        <Link href="/" className="flex items-center gap-3">
          <div className="relative flex items-center justify-center h-10 w-10 bg-primary rounded-xl shadow-lg">
            <Globe className="h-6 w-6 text-white animate-pulse" />
          </div>
          <div className="flex flex-col">
            <span className="text-xl font-black tracking-tighter text-primary">TOURIST <span className="text-accent">DMC</span></span>
            <span className="text-[9px] font-bold uppercase tracking-[0.2em] text-muted-foreground leading-none">Quadrant Group LLP</span>
          </div>
        </Link>

        {/* Desktop Nav */}
        <nav className="hidden lg:flex items-center gap-8">
          {NAV_LINKS.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className={cn(
                "text-sm font-semibold transition-all hover:text-accent",
                pathname === link.href ? "text-accent border-b-2 border-accent" : "text-muted-foreground"
              )}
            >
              {link.label}
            </Link>
          ))}
          <Button asChild variant="default" size="sm" className="ml-4 rounded-full px-8 bg-accent hover:bg-accent/90">
            <Link href="/itinerary-tool">AI Planner</Link>
          </Button>
        </nav>

        {/* Mobile Toggle */}
        <button
          className="lg:hidden p-2 text-muted-foreground hover:text-primary transition-colors"
          onClick={() => setIsMenuOpen(!isMenuOpen)}
          aria-label="Toggle Menu"
        >
          {isMenuOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
        </button>
      </div>

      {/* Mobile Nav */}
      {isMenuOpen && (
        <div className="lg:hidden bg-background border-b animate-in slide-in-from-top duration-300">
          <nav className="flex flex-col p-6 gap-4">
            {NAV_LINKS.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className={cn(
                  "text-lg font-bold p-3 rounded-xl transition-colors",
                  pathname === link.href ? "bg-accent/10 text-accent" : "text-muted-foreground hover:bg-muted"
                )}
                onClick={() => setIsMenuOpen(false)}
              >
                {link.label}
              </Link>
            ))}
            <Button asChild variant="default" className="mt-4 w-full bg-accent rounded-full py-6 text-lg font-bold">
              <Link href="/itinerary-tool" onClick={() => setIsMenuOpen(false)}>AI Itinerary Assistant</Link>
            </Button>
          </nav>
        </div>
      )}
    </header>
  );
}