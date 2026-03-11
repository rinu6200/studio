
import Image from "next/image";
import { PlaceHolderImages } from "@/lib/placeholder-images";
import { CheckCircle2, Target, Eye, Gem } from "lucide-react";

export default function About() {
  return (
    <div className="flex flex-col w-full">
      <section className="py-24 bg-background overflow-hidden">
        <div className="container mx-auto px-4 sm:px-6">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-20 items-center">
            <div className="space-y-8">
              <div className="space-y-4">
                <span className="text-accent font-bold uppercase tracking-widest text-sm">Who We Are</span>
                <h1 className="text-4xl md:text-5xl font-extrabold text-primary">Your Boots on the Ground in Kerala</h1>
                <p className="text-lg text-muted-foreground leading-relaxed">
                  Tourist DMC, a proud division of Quadrant Group LLP, is a premier Destination Management Company specializing in high-value B2B travel solutions for Kerala.
                </p>
              </div>
              <p className="text-muted-foreground leading-relaxed">
                At Tourist DMC, we bridge the gap between global travel partners and the authentic Kerala experience. Backed by the operational strength of Quadrant Group LLP, we combine decades of industry integrity with deep-rooted local expertise. We don't just book tours; we manage the entire lifecycle of a guest's journey to ensure your brand reputation remains flawless.
              </p>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {[
                  "Decades of integrity",
                  "Deep local roots",
                  "Direct supplier pricing",
                  "24/7 Ground Operations"
                ].map((item, i) => (
                  <div key={i} className="flex items-center gap-3 p-4 bg-primary/5 rounded-2xl">
                    <CheckCircle2 className="h-5 w-5 text-primary shrink-0" />
                    <span className="font-semibold text-sm">{item}</span>
                  </div>
                ))}
              </div>
            </div>
            <div className="relative aspect-square">
              <div className="absolute inset-0 bg-accent/10 rounded-[60px] translate-x-8 translate-y-8 -z-10" />
              <Image
                src={PlaceHolderImages.find(img => img.id === "culture-kathakali")?.imageUrl || ""}
                alt="Kerala Culture"
                fill
                className="object-cover rounded-[60px] shadow-2xl"
              />
            </div>
          </div>
        </div>
      </section>

      <section className="py-24 bg-secondary/30">
        <div className="container mx-auto px-4 sm:px-6">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
            <div className="p-10 bg-white rounded-[40px] shadow-sm space-y-6">
              <div className="h-16 w-16 bg-primary/10 rounded-3xl flex items-center justify-center text-primary">
                <Target className="h-8 w-8" />
              </div>
              <h3 className="text-2xl font-bold text-primary">Our Mission</h3>
              <p className="text-muted-foreground leading-relaxed">
                To empower travel businesses worldwide by providing the most reliable, transparent, and innovative destination management services in Kerala.
              </p>
            </div>
            <div className="p-10 bg-white rounded-[40px] shadow-sm space-y-6">
              <div className="h-16 w-16 bg-primary/10 rounded-3xl flex items-center justify-center text-primary">
                <Eye className="h-8 w-8" />
              </div>
              <h3 className="text-2xl font-bold text-primary">Our Vision</h3>
              <p className="text-muted-foreground leading-relaxed">
                To be the global benchmark for ethical and experiential destination management in "God's Own Country," Kerala.
              </p>
            </div>
            <div className="p-10 bg-white rounded-[40px] shadow-sm space-y-6">
              <div className="h-16 w-16 bg-primary/10 rounded-3xl flex items-center justify-center text-primary">
                <Gem className="h-8 w-8" />
              </div>
              <h3 className="text-2xl font-bold text-primary">Core Values</h3>
              <p className="text-muted-foreground leading-relaxed">
                Integrity, local authenticity, transparency, and relentless focus on the guest experience lifecycle.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Operation Details */}
      <section className="py-24 bg-white">
        <div className="container mx-auto px-4 sm:px-6 text-center space-y-12">
          <h2 className="text-3xl md:text-4xl font-bold text-primary">Powered by Quadrant Group LLP</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-8">
            <div className="p-8 space-y-2 border rounded-3xl">
              <p className="text-4xl font-black text-primary">32+</p>
              <p className="text-sm font-bold uppercase tracking-widest text-muted-foreground">GSTIN Registered</p>
            </div>
             <div className="p-8 space-y-2 border rounded-3xl">
              <p className="text-4xl font-black text-primary">100%</p>
              <p className="text-sm font-bold uppercase tracking-widest text-muted-foreground">Self-Owned Fleet</p>
            </div>
             <div className="p-8 space-y-2 border rounded-3xl">
              <p className="text-4xl font-black text-primary">24/7</p>
              <p className="text-sm font-bold uppercase tracking-widest text-muted-foreground">Ground Support</p>
            </div>
             <div className="p-8 space-y-2 border rounded-3xl">
              <p className="text-4xl font-black text-primary">50+</p>
              <p className="text-sm font-bold uppercase tracking-widest text-muted-foreground">Local Partners</p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
