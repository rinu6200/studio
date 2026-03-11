import Link from "next/link";
import Image from "next/image";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { CheckCircle2, ShieldCheck, Users, Clock, ArrowRight, Star, Globe, Leaf } from "lucide-react";
import { PlaceHolderImages } from "@/lib/placeholder-images";

export default function Home() {
  const heroImage = PlaceHolderImages.find(img => img.id === "hero-kerala")?.imageUrl || "";
  
  const stats = [
    { label: "Direct Pricing", value: "100%", icon: <ShieldCheck className="h-6 w-6 text-primary" /> },
    { label: "B2B Partners", value: "500+", icon: <Users className="h-6 w-6 text-primary" /> },
    { label: "On-Ground", value: "24/7", icon: <Clock className="h-6 w-6 text-primary" /> },
    { label: "Eco-Focus", value: "A-Grade", icon: <Leaf className="h-6 w-6 text-accent" /> },
  ];

  return (
    <div className="flex flex-col w-full">
      {/* Hero Section */}
      <section className="relative h-[90vh] w-full flex items-center overflow-hidden">
        <Image
          src={heroImage}
          alt="Vibrant Kerala Landscapes"
          fill
          className="object-cover scale-105 animate-in zoom-in duration-1000"
          priority
          data-ai-hint="kerala nature"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-primary/90 via-primary/40 to-transparent" />
        <div className="container relative z-10 mx-auto px-4 sm:px-6">
          <div className="max-w-4xl space-y-8">
            <Badge className="bg-accent text-white border-none px-6 py-2 text-xs font-black uppercase tracking-[0.3em] shadow-xl">
              Destination Management Expert
            </Badge>
            <h1 className="text-5xl md:text-8xl font-black text-white leading-[0.9] tracking-tighter">
              Discover <span className="text-accent underline decoration-accent/30 decoration-8">God's Own</span> Country Authentically
            </h1>
            <p className="text-xl md:text-2xl text-white/90 font-bold max-w-2xl leading-snug">
              Tourist DMC provides high-vibrancy, eco-conscious travel solutions for global B2B partners. Wholesale rates, unbranded operations, and unmatched local expertise.
            </p>
            <div className="flex flex-col sm:flex-row gap-6 pt-6">
              <Button asChild size="lg" className="rounded-full px-12 h-16 text-xl font-black bg-accent hover:bg-accent/90 shadow-2xl hover:shadow-accent/40 transition-all">
                <Link href="/partnership">Partner With Us</Link>
              </Button>
              <Button asChild variant="outline" size="lg" className="rounded-full px-12 h-16 text-xl font-black bg-white/10 text-white border-white/40 backdrop-blur-md hover:bg-white/20 transition-all">
                <Link href="/services">B2B Rate Card</Link>
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-16 bg-white border-b overflow-hidden">
        <div className="container mx-auto px-4 sm:px-6">
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-12">
            {stats.map((stat, idx) => (
              <div key={idx} className="flex flex-col items-center lg:items-start gap-4 p-6 rounded-[32px] bg-secondary/30 hover:bg-secondary/50 transition-colors">
                <div className="p-4 rounded-2xl bg-white shadow-sm">{stat.icon}</div>
                <div>
                  <div className="text-4xl font-black text-primary tracking-tighter">{stat.value}</div>
                  <div className="text-xs text-muted-foreground font-black uppercase tracking-widest">{stat.label}</div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Eco Theme Intro */}
      <section className="py-32 bg-background">
        <div className="container mx-auto px-4 sm:px-6">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-24 items-center">
            <div className="space-y-10">
              <div className="space-y-6">
                <div className="flex items-center gap-3 text-accent font-black uppercase tracking-[0.2em] text-sm">
                  <Leaf className="h-5 w-5" />
                  Sustainable & Authentic
                </div>
                <h2 className="text-4xl md:text-6xl font-black text-primary tracking-tighter leading-[1.1]">The Green Heart of Kerala Operations</h2>
                <p className="text-xl text-muted-foreground font-medium leading-relaxed">
                  We don't just book tours; we curate life-cycles. From the misty Western Ghats to the emerald backwaters, our "boots-on-the-ground" approach ensures every guest experiences the vibrant soul of Kerala with zero friction.
                </p>
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-8">
                {[
                  "Self-Owned Eco Fleet",
                  "24/7 Real-Time Support",
                  "White-Label Execution",
                  "Zero Middleman Rates",
                  "Verified Local Experts",
                  "Carbon-Conscious Travel"
                ].map((feature, idx) => (
                  <div key={idx} className="flex items-center gap-4 group">
                    <div className="h-10 w-10 rounded-full bg-accent/10 flex items-center justify-center group-hover:bg-accent group-hover:text-white transition-all">
                      <CheckCircle2 className="h-5 w-5" />
                    </div>
                    <span className="text-lg font-bold text-primary tracking-tight">{feature}</span>
                  </div>
                ))}
              </div>
              <Button asChild variant="link" className="text-accent font-black p-0 text-xl hover:no-underline group">
                <Link href="/about" className="flex items-center gap-3">
                  Our Operations Profile <ArrowRight className="h-6 w-6 transition-transform group-hover:translate-x-2" />
                </Link>
              </Button>
            </div>
            <div className="relative h-[600px] rounded-[60px] overflow-hidden shadow-2xl group">
              <Image
                src={PlaceHolderImages.find(img => img.id === "munnar")?.imageUrl || ""}
                alt="Lush Munnar Tea Estates"
                fill
                className="object-cover transition-transform duration-1000 group-hover:scale-110"
                data-ai-hint="munnar tea"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-primary/80 to-transparent opacity-60" />
              <div className="absolute bottom-12 left-12 right-12 p-8 bg-white/95 backdrop-blur-xl rounded-[40px] border border-white/20 shadow-2xl">
                <p className="text-primary font-black text-2xl italic leading-tight tracking-tight">
                  "Empowering travel businesses with the most authentic Kerala circuits since 1994."
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Services Vibrant Card Grid */}
      <section className="py-32 bg-secondary/50">
        <div className="container mx-auto px-4 sm:px-6">
          <div className="text-center max-w-3xl mx-auto mb-20 space-y-6">
             <div className="inline-flex items-center gap-2 px-4 py-2 bg-accent/10 rounded-full text-accent font-black text-xs uppercase tracking-widest">
              <Globe className="h-4 w-4" /> B2B Specializations
            </div>
            <h2 className="text-4xl md:text-6xl font-black text-primary tracking-tighter">Wholesale Kerala Solutions</h2>
            <p className="text-xl text-muted-foreground font-medium">Precision-engineered travel management for agents who demand excellence.</p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-10">
            {[
              { title: "Net-Rate Packages", icon: "💎", desc: "Wholesale pricing on Munnar, Alleppey, and Wayanad circuits with direct vendor control." },
              { title: "White-Label Ops", icon: "🏷️", desc: "Your branding, our execution. Unbranded vehicles and specialized guest welcoming." },
              { title: "MICE & Corporate", icon: "🤝", desc: "Full-scale logistics for retreats, venue sourcing, and high-impact event management." }
            ].map((service, idx) => (
              <Card key={idx} className="border-none shadow-xl hover:shadow-2xl transition-all rounded-[48px] overflow-hidden bg-white group">
                <CardContent className="p-12 space-y-8 text-center flex flex-col items-center h-full">
                  <div className="text-7xl mb-4 group-hover:scale-125 transition-transform duration-500">{service.icon}</div>
                  <h3 className="text-3xl font-black text-primary tracking-tighter">{service.title}</h3>
                  <p className="text-muted-foreground font-medium leading-relaxed flex-grow">
                    {service.desc}
                  </p>
                  <Button variant="outline" className="w-full h-14 rounded-full border-primary/20 hover:bg-primary text-primary hover:text-white font-black text-lg">
                    Inquire Details
                  </Button>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Destinations Preview - Vibrant Grid */}
      <section className="py-32 bg-white">
        <div className="container mx-auto px-4 sm:px-6">
          <div className="flex flex-col md:flex-row justify-between items-end mb-20 gap-8">
            <div className="space-y-6 max-w-2xl text-center md:text-left">
              <h2 className="text-4xl md:text-7xl font-black text-primary tracking-tighter">Kerala's Iconic Hubs</h2>
              <p className="text-xl text-muted-foreground font-medium leading-relaxed">Managed operations across every emerald corner of God's Own Country.</p>
            </div>
            <Button asChild size="lg" variant="outline" className="rounded-full px-10 h-16 text-lg font-black border-primary text-primary hover:bg-primary hover:text-white">
              <Link href="/destinations">Explore All Routes</Link>
            </Button>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
            {["munnar", "alleppey", "thekkady", "kovalam"].map((destId) => {
              const dest = PlaceHolderImages.find(img => img.id === destId);
              return (
                <Link key={destId} href="/destinations" className="group relative h-[450px] rounded-[40px] overflow-hidden shadow-2xl">
                  <Image
                    src={dest?.imageUrl || ""}
                    alt={dest?.description || ""}
                    fill
                    className="object-cover transition-transform duration-700 group-hover:scale-110"
                    data-ai-hint={dest?.imageHint}
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-primary via-primary/20 to-transparent opacity-80" />
                  <div className="absolute bottom-10 left-10 text-white">
                    <Badge className="bg-accent mb-4 px-4 py-1 text-[10px] font-black uppercase tracking-widest border-none">Top Circuit</Badge>
                    <h3 className="text-3xl font-black tracking-tighter capitalize">{destId}</h3>
                    <div className="flex items-center gap-2 mt-2 font-bold text-accent group-hover:translate-x-2 transition-transform">
                      View Net Rates <ArrowRight className="h-4 w-4" />
                    </div>
                  </div>
                </Link>
              );
            })}
          </div>
        </div>
      </section>

      {/* CTA Section - Vibrant Blue & Green */}
      <section className="py-32 bg-primary relative overflow-hidden">
        <div className="absolute inset-0 opacity-10 pointer-events-none">
           <Globe className="h-[800px] w-[800px] text-white -right-40 -bottom-40 absolute animate-spin-slow" />
        </div>
        <div className="container relative z-10 mx-auto px-4 sm:px-6 text-center space-y-12">
          <h2 className="text-5xl md:text-8xl font-black text-white max-w-5xl mx-auto tracking-tighter leading-none">
            Scale Your <span className="text-accent italic">Kerala Portfolio</span> with Us
          </h2>
          <p className="text-2xl text-white/80 max-w-3xl mx-auto font-bold">
            Join 500+ global travel partners and unlock middleman-free rates and 24/7 on-ground execution.
          </p>
          <div className="flex flex-col sm:flex-row gap-8 justify-center items-center">
            <Button asChild size="lg" className="rounded-full px-16 h-20 text-2xl font-black bg-accent text-white hover:bg-accent/90 shadow-2xl">
              <Link href="/partnership">Apply for B2B Access</Link>
            </Button>
            <Button asChild variant="outline" size="lg" className="rounded-full px-16 h-20 text-2xl font-black border-white/40 text-white hover:bg-white/10">
              <Link href="/contact">Request Net Pricing</Link>
            </Button>
          </div>
        </div>
      </section>
    </div>
  );
}