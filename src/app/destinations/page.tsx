
import Image from "next/image";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { PlaceHolderImages } from "@/lib/placeholder-images";
import { MapPin, ArrowRight } from "lucide-react";

const DESTINATIONS = [
  { id: "munnar", name: "Munnar", tagline: "The Misty Tea Gardens", type: "Hill Station" },
  { id: "alleppey", name: "Alleppey", tagline: "Venice of the East", type: "Backwaters" },
  { id: "thekkady", name: "Thekkady", tagline: "Wildlife & Spices", type: "Wildlife Sanctuary" },
  { id: "kovalam", name: "Kovalam", tagline: "Pristine Crescent Beaches", type: "Coastal" },
  { id: "wayanad", name: "Wayanad", tagline: "Land of Paddy Fields", type: "Adventure/Nature" },
  { id: "kumarakom", name: "Kumarakom", tagline: "Lake City Serenity", type: "Backwaters" },
  { id: "kochi", name: "Kochi", tagline: "Queen of Arabian Sea", type: "Culture/History" },
  { id: "varkala", name: "Varkala", tagline: "Cliffside Beaches", type: "Coastal" },
];

export default function Destinations() {
  return (
    <div className="flex flex-col w-full">
      <section className="bg-primary py-20 text-white relative overflow-hidden">
        <div className="container mx-auto px-4 sm:px-6 relative z-10 text-center">
          <h1 className="text-4xl md:text-5xl font-extrabold mb-6">Discover Kerala's Iconic Hubs</h1>
          <p className="text-xl text-white/80 max-w-3xl mx-auto">
            From the emerald backwaters to the misty Western Ghats, we manage operations across every key circuit in Kerala.
          </p>
        </div>
        <div className="absolute inset-0 opacity-10 flex items-center justify-center">
           <MapPin className="h-[400px] w-[400px] text-white" />
        </div>
      </section>

      <section className="py-24 bg-background">
        <div className="container mx-auto px-4 sm:px-6">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8">
            {DESTINATIONS.map((dest) => {
              const image = PlaceHolderImages.find(img => img.id === dest.id)?.imageUrl;
              return (
                <div key={dest.id} className="group flex flex-col bg-white rounded-3xl overflow-hidden shadow-sm hover:shadow-xl transition-all duration-300">
                  <div className="relative h-64 overflow-hidden">
                    <Image
                      src={image || ""}
                      alt={dest.name}
                      fill
                      className="object-cover transition-transform duration-500 group-hover:scale-110"
                      data-ai-hint={PlaceHolderImages.find(img => img.id === dest.id)?.imageHint}
                    />
                    <div className="absolute top-4 left-4">
                      <Badge className="bg-white/90 text-primary border-none text-[10px] uppercase font-bold tracking-widest">{dest.type}</Badge>
                    </div>
                  </div>
                  <div className="p-8 space-y-4">
                    <h3 className="text-2xl font-bold text-foreground">{dest.name}</h3>
                    <p className="text-muted-foreground text-sm line-clamp-2">{dest.tagline}</p>
                    <div className="pt-4 flex items-center justify-between border-t">
                      <Button variant="ghost" className="p-0 text-primary font-bold hover:bg-transparent group/btn flex items-center gap-2">
                        Explore Packages <ArrowRight className="h-4 w-4 transition-transform group-hover/btn:translate-x-1" />
                      </Button>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* CTA section for custom routes */}
      <section className="py-24 bg-secondary/30">
        <div className="container mx-auto px-4 sm:px-6">
          <div className="bg-white rounded-[40px] p-12 md:p-20 shadow-lg flex flex-col md:flex-row gap-12 items-center">
            <div className="flex-1 space-y-6">
              <h2 className="text-3xl md:text-4xl font-bold text-primary">Need a customized circuit?</h2>
              <p className="text-lg text-muted-foreground">
                We specialize in tailor-made FIT and Group itineraries. Whether it's a specialized pilgrimage circuit (Ramphal/Sabarimala) or a hidden village experience, our local boots-on-the-ground team can make it happen.
              </p>
              <Button asChild size="lg" className="rounded-full px-10 font-bold">
                <Link href="/itinerary-tool">Try our AI Route Planner</Link>
              </Button>
            </div>
            <div className="flex-1 grid grid-cols-2 gap-4">
               {["culture-kathakali", "ayurveda"].map(id => (
                 <div key={id} className="relative h-48 rounded-2xl overflow-hidden shadow-md">
                   <Image
                    src={PlaceHolderImages.find(img => img.id === id)?.imageUrl || ""}
                    alt="Kerala Experience"
                    fill
                    className="object-cover"
                   />
                 </div>
               ))}
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
