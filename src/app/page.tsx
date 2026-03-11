import Link from "next/link";
import Image from "next/image";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { CheckCircle2, ShieldCheck, Users, Clock, ArrowRight, Star, Plane } from "lucide-react";
import { PlaceHolderImages } from "@/lib/placeholder-images";

export default function Home() {
  const heroImage = PlaceHolderImages.find(img => img.id === "hero-kerala")?.imageUrl || "";
  
  const stats = [
    { label: "Direct Supplier", value: "100%", icon: <ShieldCheck className="h-5 w-5 text-primary" /> },
    { label: "Travel Partners", value: "500+", icon: <Users className="h-5 w-5 text-primary" /> },
    { label: "Ground Support", value: "24/7", icon: <Clock className="h-5 w-5 text-primary" /> },
    { label: "Local Expertise", value: "Decades", icon: <Star className="h-5 w-5 text-primary" /> },
  ];

  const coreServices = [
    {
      title: "Wholesale Packages",
      description: "Exclusive net rates for Munnar, Alleppey, and more iconic circuits.",
      icon: "🏖️"
    },
    {
      title: "White-Label Support",
      description: "We act as your extended office with branded welcome boards and vehicles.",
      icon: "🏷️"
    },
    {
      title: "MICE & Corporate",
      description: "Logistics for retreats, venue sourcing, and team-building coordination.",
      icon: "🏢"
    }
  ];

  return (
    <div className="flex flex-col w-full">
      {/* Hero Section */}
      <section className="relative h-[85vh] w-full flex items-center overflow-hidden">
        <Image
          src={heroImage}
          alt="Kerala Backwaters"
          fill
          className="object-cover"
          priority
          data-ai-hint="Kerala landscape"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-black/70 via-black/40 to-transparent" />
        <div className="container relative z-10 mx-auto px-4 sm:px-6">
          <div className="max-w-3xl space-y-6">
            <Badge className="bg-accent text-white border-none px-4 py-1 text-sm font-semibold uppercase tracking-wider">
              Destination Management Company
            </Badge>
            <h1 className="text-4xl md:text-6xl font-extrabold text-white leading-tight">
              Your Trusted <span className="text-accent">B2B Travel Partner</span> in Kerala
            </h1>
            <p className="text-lg md:text-xl text-white/90 font-medium max-w-2xl leading-relaxed">
              We provide seamless end-to-end execution for your clients in God's Own Country. Wholesale rates, white-label services, and 24/7 ground support.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 pt-4">
              <Button asChild size="lg" className="rounded-full px-8 text-lg font-semibold bg-primary hover:bg-primary/90">
                <Link href="/partnership">Partner With Us</Link>
              </Button>
              <Button asChild variant="outline" size="lg" className="rounded-full px-8 text-lg font-semibold bg-white/10 text-white border-white/30 hover:bg-white/20 hover:text-white">
                <Link href="/services">Request B2B Rates</Link>
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-12 bg-white border-b">
        <div className="container mx-auto px-4 sm:px-6">
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-8">
            {stats.map((stat, idx) => (
              <div key={idx} className="flex items-center gap-4 justify-center md:justify-start">
                <div className="p-3 rounded-2xl bg-primary/5">{stat.icon}</div>
                <div>
                  <div className="text-2xl font-bold text-foreground">{stat.value}</div>
                  <div className="text-sm text-muted-foreground font-medium uppercase tracking-wide">{stat.label}</div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Intro Section */}
      <section className="py-24 bg-background">
        <div className="container mx-auto px-4 sm:px-6">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            <div className="space-y-8">
              <div className="space-y-4">
                <h2 className="text-3xl md:text-4xl font-bold text-primary">Reliable Kerala Destination Management</h2>
                <p className="text-lg text-muted-foreground leading-relaxed">
                  At Tourist DMC, we bridge the gap between global travel partners and the authentic Kerala experience. Backed by the operational strength of Quadrant Group LLP, we combine decades of industry integrity with deep-rooted local expertise.
                </p>
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                {[
                  "Verified Self-Owned Fleet",
                  "24/7 On-Trip Ground Support",
                  "Unbranded/Primary Operator Vehicles",
                  "Middleman-Free Direct Pricing",
                  "Sustainable Ethical Tourism",
                  "Experiential Activity Planning"
                ].map((feature, idx) => (
                  <div key={idx} className="flex items-start gap-3">
                    <CheckCircle2 className="h-5 w-5 text-accent shrink-0 mt-0.5" />
                    <span className="text-sm font-medium text-foreground">{feature}</span>
                  </div>
                ))}
              </div>
              <Button asChild variant="link" className="text-primary font-bold p-0 text-lg hover:no-underline flex items-center gap-2 group">
                <Link href="/about">Learn more about our profile <ArrowRight className="h-5 w-5 transition-transform group-hover:translate-x-1" /></Link>
              </Button>
            </div>
            <div className="relative h-[500px] rounded-3xl overflow-hidden shadow-2xl">
              <Image
                src={PlaceHolderImages.find(img => img.id === "alleppey")?.imageUrl || ""}
                alt="Kerala Backwaters"
                fill
                className="object-cover"
                data-ai-hint="Alleppey houseboat"
              />
              <div className="absolute bottom-8 left-8 right-8 p-6 bg-white/90 backdrop-blur rounded-2xl border border-white/20">
                <p className="text-primary font-bold text-xl italic">"We don't just book tours; we manage the entire lifecycle of a guest's journey."</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Services Highlights */}
      <section className="py-24 bg-secondary/50">
        <div className="container mx-auto px-4 sm:px-6">
          <div className="text-center max-w-2xl mx-auto mb-16 space-y-4">
            <h2 className="text-3xl md:text-4xl font-bold text-foreground">Our Core B2B Specializations</h2>
            <p className="text-muted-foreground">Tailored solutions designed to empower travel agents and corporate planners.</p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {coreServices.map((service, idx) => (
              <Card key={idx} className="border-none shadow-sm hover:shadow-md transition-shadow rounded-2xl overflow-hidden bg-white">
                <CardContent className="p-10 space-y-6">
                  <div className="text-5xl">{service.icon}</div>
                  <h3 className="text-2xl font-bold text-primary">{service.title}</h3>
                  <p className="text-muted-foreground leading-relaxed">
                    {service.description}
                  </p>
                  <Button variant="outline" className="w-full rounded-full border-primary/20 hover:bg-primary/5 text-primary">
                    Learn More
                  </Button>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Destinations Preview */}
      <section className="py-24 bg-white">
        <div className="container mx-auto px-4 sm:px-6">
          <div className="flex flex-col md:flex-row justify-between items-end mb-16 gap-6">
            <div className="space-y-4 max-w-xl">
              <h2 className="text-3xl md:text-4xl font-bold text-foreground">Iconic Kerala Destinations</h2>
              <p className="text-muted-foreground">From misty hill stations to tranquil backwaters, we cover it all with local finesse.</p>
            </div>
            <Button asChild variant="outline" className="rounded-full px-8">
              <Link href="/destinations">View All Destinations</Link>
            </Button>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {["munnar", "alleppey", "thekkady", "kovalam"].map((destId) => {
              const dest = PlaceHolderImages.find(img => img.id === destId);
              return (
                <Link key={destId} href="/destinations" className="group relative h-80 rounded-2xl overflow-hidden">
                  <Image
                    src={dest?.imageUrl || ""}
                    alt={dest?.description || ""}
                    fill
                    className="object-cover transition-transform duration-500 group-hover:scale-110"
                    data-ai-hint={dest?.imageHint}
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent" />
                  <div className="absolute bottom-6 left-6 text-white">
                    <h3 className="text-xl font-bold capitalize">{destId}</h3>
                    <p className="text-xs text-white/70">Explore Packages</p>
                  </div>
                </Link>
              );
            })}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-24 bg-primary relative overflow-hidden">
        <div className="absolute top-0 right-0 opacity-10 pointer-events-none">
           <Plane className="h-96 w-96 text-white" />
        </div>
        <div className="container mx-auto px-4 sm:px-6 relative z-10 text-center space-y-8">
          <h2 className="text-3xl md:text-5xl font-bold text-white max-w-3xl mx-auto">
            Ready to Provide Your Clients with a Flawless Kerala Experience?
          </h2>
          <p className="text-xl text-white/80 max-w-2xl mx-auto">
            Join our network of global travel partners and benefit from direct supplier rates and 24/7 ground support.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button asChild size="lg" className="rounded-full px-12 text-lg font-bold bg-accent text-white hover:bg-accent/90">
              <Link href="/partnership">Apply for Partnership</Link>
            </Button>
            <Button asChild variant="outline" size="lg" className="rounded-full px-12 text-lg font-bold border-white/40 text-white hover:bg-white/10 hover:text-white">
              <Link href="/contact">Contact Us</Link>
            </Button>
          </div>
        </div>
      </section>
    </div>
  );
}
