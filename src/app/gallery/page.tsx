
import Image from "next/image";
import { PlaceHolderImages } from "@/lib/placeholder-images";
import { Badge } from "@/components/ui/badge";

const GALLERY_CATEGORIES = [
  { id: "all", label: "All Experiences" },
  { id: "backwaters", label: "Backwaters" },
  { id: "hills", label: "Hill Stations" },
  { id: "beaches", label: "Coastal" },
  { id: "culture", label: "Culture & Spa" },
];

export default function Gallery() {
  const images = PlaceHolderImages;

  return (
    <div className="flex flex-col w-full">
      <section className="py-20 bg-primary text-white text-center">
        <div className="container mx-auto px-4 sm:px-6 space-y-4">
          <h1 className="text-4xl md:text-5xl font-extrabold">Kerala Visual Journey</h1>
          <p className="text-xl text-white/70 max-w-2xl mx-auto">
            A glimpse into the stunning landscapes and rich culture we offer your guests.
          </p>
        </div>
      </section>

      <section className="py-12 border-b bg-background sticky top-20 z-40">
        <div className="container mx-auto px-4 sm:px-6 flex flex-wrap gap-4 justify-center">
          {GALLERY_CATEGORIES.map((cat) => (
            <button
              key={cat.id}
              className="px-6 py-2 rounded-full border border-primary/20 text-sm font-semibold hover:bg-primary hover:text-white transition-all focus:bg-primary focus:text-white"
            >
              {cat.label}
            </button>
          ))}
        </div>
      </section>

      <section className="py-24 bg-background">
        <div className="container mx-auto px-4 sm:px-6">
          <div className="columns-1 md:columns-2 lg:columns-3 gap-8 space-y-8">
            {images.map((img, idx) => (
              <div key={idx} className="relative group rounded-3xl overflow-hidden shadow-sm hover:shadow-2xl transition-all break-inside-avoid">
                <Image
                  src={img.imageUrl}
                  alt={img.description}
                  width={800}
                  height={600}
                  className="w-full h-auto transition-transform duration-700 group-hover:scale-110"
                  data-ai-hint={img.imageHint}
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity flex flex-col justify-end p-8">
                  <p className="text-white font-bold text-lg">{img.description}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
