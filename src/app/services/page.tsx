
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Plane, Hotel, Anchor, Bus, Map, Users, Settings, Headphones } from "lucide-react";
import Link from "next/link";

const SERVICES = [
  {
    title: "Kerala Tour Packages",
    desc: "Wholesale net rates for iconic circuits including Munnar, Alleppey, and Thekkady.",
    icon: <Plane className="h-10 w-10" />
  },
  {
    title: "Hotel Bookings",
    desc: "Handpicked selection of 3-star to 5-star luxury resorts and boutique stays at negotiated rates.",
    icon: <Hotel className="h-10 w-10" />
  },
  {
    title: "Houseboat Operations",
    desc: "Premium Alleppey/Kumarakom cruises with strict quality and hygiene audits.",
    icon: <Anchor className="h-10 w-10" />
  },
  {
    title: "Transportation Services",
    desc: "Self-owned fleet of well-maintained cabs and coaches with polished drivers.",
    icon: <Bus className="h-10 w-10" />
  },
  {
    title: "Customized Travel Solutions",
    desc: "Tailor-made plans ranging from luxury honeymoon retreats to pilgrim groups.",
    icon: <Settings className="h-10 w-10" />
  },
  {
    title: "MICE & Corporate",
    desc: "Logistics for corporate retreats, venue sourcing, and team-building coordination.",
    icon: <Users className="h-10 w-10" />
  },
  {
    title: "Destination Management",
    desc: "Full end-to-end execution of the guest's journey with white-label support.",
    icon: <Map className="h-10 w-10" />
  },
  {
    title: "24/7 Support",
    desc: "Real-time assistance for your guests handling on-trip requests instantly.",
    icon: <Headphones className="h-10 w-10" />
  }
];

export default function Services() {
  return (
    <div className="flex flex-col w-full">
      <section className="bg-primary/5 py-24">
        <div className="container mx-auto px-4 sm:px-6 text-center space-y-6">
          <Badge className="bg-primary text-white border-none px-4 py-1 text-xs uppercase tracking-widest font-bold">What We Offer</Badge>
          <h1 className="text-4xl md:text-5xl font-extrabold text-foreground">Comprehensive B2B Specializations</h1>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto leading-relaxed">
            From direct pricing on hotels to full-scale event logistics, we act as your local extended back office in Kerala.
          </p>
        </div>
      </section>

      <section className="py-24 bg-background">
        <div className="container mx-auto px-4 sm:px-6">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {SERVICES.map((service, i) => (
              <Card key={i} className="group border-none shadow-sm hover:shadow-xl transition-all duration-300 rounded-[32px] bg-white">
                <CardContent className="p-10 flex flex-col h-full space-y-6">
                  <div className="p-4 bg-primary/5 text-primary rounded-2xl w-fit group-hover:bg-primary group-hover:text-white transition-colors duration-300">
                    {service.icon}
                  </div>
                  <h3 className="text-xl font-bold text-foreground">{service.title}</h3>
                  <p className="text-muted-foreground text-sm leading-relaxed flex-1">
                    {service.desc}
                  </p>
                  <Button variant="ghost" asChild className="p-0 text-primary font-bold hover:bg-transparent flex items-center justify-start gap-2">
                    <Link href="/contact">Inquire Now</Link>
                  </Button>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      <section className="py-24 bg-primary text-white text-center">
        <div className="container mx-auto px-4 sm:px-6 space-y-8">
          <h2 className="text-3xl md:text-4xl font-bold">Ready to get our exclusive net rates?</h2>
          <p className="text-xl text-white/70 max-w-2xl mx-auto">
            Our rate sheets are available exclusively for verified travel agents and tour operators.
          </p>
          <Button asChild size="lg" className="rounded-full px-12 bg-accent text-white hover:bg-accent/90 text-lg font-bold">
            <Link href="/partnership">Request B2B Access</Link>
          </Button>
        </div>
      </section>
    </div>
  );
}
