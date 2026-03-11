
"use client";

import { useState } from "react";
import { generateCustomKeralaItinerary, type GenerateCustomKeralaItineraryOutput } from "@/ai/flows/generate-custom-kerala-itinerary";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Checkbox } from "@/components/ui/checkbox";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Plane, Calendar, MapPin, Coffee, Utensils, Info, Sparkles, Loader2, ChevronDown, ChevronUp } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { ScrollArea } from "@/components/ui/scroll-area";

const INTEREST_OPTIONS = [
  "Ayurveda", "Culture", "Wildlife", "Beaches", "Backwaters", "Hill Stations", "Adventure", "Honeymoon", "Pilgrimage"
];

export default function ItineraryTool() {
  const [loading, setLoading] = useState(false);
  const [itinerary, setItinerary] = useState<GenerateCustomKeralaItineraryOutput | null>(null);
  const [interests, setInterests] = useState<string[]>([]);
  
  async function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setLoading(true);
    
    const formData = new FormData(event.currentTarget);
    const durationDays = parseInt(formData.get("durationDays") as string);
    const budget = formData.get("budget") as "economy" | "mid-range" | "luxury";
    const clientNotes = formData.get("clientNotes") as string;
    
    try {
      const result = await generateCustomKeralaItinerary({
        durationDays,
        interests,
        budget,
        clientNotes
      });
      setItinerary(result);
    } catch (error) {
      console.error("Failed to generate itinerary:", error);
    } finally {
      setLoading(false);
    }
  }

  const toggleInterest = (interest: string) => {
    setInterests(prev => 
      prev.includes(interest) 
        ? prev.filter(i => i !== interest) 
        : [...prev, interest]
    );
  };

  return (
    <div className="container mx-auto px-4 py-12">
      <div className="max-w-6xl mx-auto space-y-12">
        <div className="text-center space-y-4">
          <Badge className="bg-primary/10 text-primary hover:bg-primary/20 px-4 py-1">B2B Travel Agent Tool</Badge>
          <h1 className="text-4xl md:text-5xl font-bold flex items-center justify-center gap-3">
            <Sparkles className="text-accent h-10 w-10" />
            AI Itinerary Assistant
          </h1>
          <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
            Draft personalized Kerala travel plans for your clients in seconds. Leverage our AI to create professional outlines that you can customize and offer.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
          {/* Form Side */}
          <div className="lg:col-span-5">
            <Card className="shadow-lg border-primary/10 h-fit sticky top-24">
              <CardHeader className="bg-primary/5 border-b">
                <CardTitle>Trip Specifications</CardTitle>
                <CardDescription>Tell us what your client is looking for</CardDescription>
              </CardHeader>
              <CardContent className="pt-8">
                <form onSubmit={handleSubmit} className="space-y-8">
                  <div className="space-y-4">
                    <Label htmlFor="durationDays" className="text-base font-semibold">Duration (Days)</Label>
                    <Input 
                      id="durationDays" 
                      name="durationDays" 
                      type="number" 
                      min="1" 
                      max="15" 
                      required 
                      defaultValue="5"
                      className="text-lg py-6"
                    />
                  </div>

                  <div className="space-y-4">
                    <Label className="text-base font-semibold">Client Interests (Select multiple)</Label>
                    <div className="grid grid-cols-2 gap-3">
                      {INTEREST_OPTIONS.map((interest) => (
                        <div key={interest} className="flex items-center space-x-2">
                          <Checkbox 
                            id={interest} 
                            checked={interests.includes(interest)}
                            onCheckedChange={() => toggleInterest(interest)}
                          />
                          <label 
                            htmlFor={interest}
                            className="text-sm font-medium leading-none peer-disabled:cursor-not-allowed peer-disabled:opacity-70 cursor-pointer"
                          >
                            {interest}
                          </label>
                        </div>
                      ))}
                    </div>
                  </div>

                  <div className="space-y-4">
                    <Label htmlFor="budget" className="text-base font-semibold">Budget Category</Label>
                    <Select name="budget" defaultValue="mid-range" required>
                      <SelectTrigger className="py-6">
                        <SelectValue placeholder="Select budget" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="economy">Economy - Value Driven</SelectItem>
                        <SelectItem value="mid-range">Mid-Range - Balanced</SelectItem>
                        <SelectItem value="luxury">Luxury - Premium Experiences</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>

                  <div className="space-y-4">
                    <Label htmlFor="clientNotes" className="text-base font-semibold">Additional Requirements (Optional)</Label>
                    <Textarea 
                      id="clientNotes" 
                      name="clientNotes" 
                      placeholder="e.g., traveling with seniors, vegan meals only, focused on yoga..." 
                      className="min-h-[100px]"
                    />
                  </div>

                  <Button type="submit" size="lg" className="w-full text-lg font-bold" disabled={loading}>
                    {loading ? (
                      <>
                        <Loader2 className="mr-2 h-5 w-5 animate-spin" />
                        Generating Magic...
                      </>
                    ) : (
                      "Generate Draft Itinerary"
                    )}
                  </Button>
                </form>
              </CardContent>
            </Card>
          </div>

          {/* Results Side */}
          <div className="lg:col-span-7 min-h-[600px]">
            {itinerary ? (
              <div className="space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-500">
                <Card className="shadow-xl border-accent/20">
                  <CardHeader className="bg-accent/5 pb-8">
                    <div className="flex justify-between items-start gap-4">
                      <div className="space-y-2">
                        <Badge variant="outline" className="text-accent border-accent">Proposed Itinerary</Badge>
                        <CardTitle className="text-3xl font-bold text-primary">{itinerary.itineraryTitle}</CardTitle>
                      </div>
                      <Button variant="outline" size="sm" onClick={() => window.print()}>Print / Save PDF</Button>
                    </div>
                    <CardDescription className="text-lg text-foreground/80 mt-4 leading-relaxed">
                      {itinerary.itineraryDescription}
                    </CardDescription>
                  </CardHeader>
                  <CardContent className="pt-8">
                    <div className="space-y-12">
                      {itinerary.days.map((day) => (
                        <div key={day.dayNumber} className="relative pl-10 border-l-2 border-primary/20 pb-8 last:pb-0">
                          <div className="absolute -left-4 top-0 bg-primary text-white w-8 h-8 rounded-full flex items-center justify-center font-bold">
                            {day.dayNumber}
                          </div>
                          <div className="space-y-6">
                            <div className="flex flex-wrap items-center gap-4">
                              <h3 className="text-2xl font-bold text-foreground">Day {day.dayNumber}: {day.location}</h3>
                            </div>
                            
                            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                              <div className="space-y-4">
                                <h4 className="flex items-center gap-2 text-sm font-bold uppercase tracking-widest text-muted-foreground">
                                  <Sparkles className="h-4 w-4 text-accent" />
                                  Planned Activities
                                </h4>
                                <ul className="space-y-2">
                                  {day.activities.map((act, i) => (
                                    <li key={i} className="flex items-start gap-2 text-sm">
                                      <div className="h-1.5 w-1.5 rounded-full bg-accent mt-1.5 shrink-0" />
                                      {act}
                                    </li>
                                  ))}
                                </ul>
                              </div>
                              <div className="space-y-6">
                                <div className="space-y-2">
                                  <h4 className="flex items-center gap-2 text-sm font-bold uppercase tracking-widest text-muted-foreground">
                                    <Calendar className="h-4 w-4 text-primary" />
                                    Accommodation
                                  </h4>
                                  <p className="text-sm font-medium">{day.accommodation}</p>
                                </div>
                                <div className="space-y-2">
                                  <h4 className="flex items-center gap-2 text-sm font-bold uppercase tracking-widest text-muted-foreground">
                                    <Utensils className="h-4 w-4 text-primary" />
                                    Meals Included
                                  </h4>
                                  <div className="flex flex-wrap gap-2">
                                    {day.meals.map((meal, i) => (
                                      <Badge key={i} variant="secondary" className="font-medium">{meal}</Badge>
                                    ))}
                                  </div>
                                </div>
                              </div>
                            </div>
                          </div>
                        </div>
                      ))}
                    </div>

                    {itinerary.notes && (
                      <div className="mt-12 p-6 bg-muted/50 rounded-2xl border-dashed border-2">
                        <h4 className="flex items-center gap-2 font-bold mb-3 text-primary">
                          <Info className="h-5 w-5" />
                          Expert Recommendations for Travel Agent
                        </h4>
                        <p className="text-sm text-muted-foreground leading-relaxed italic">
                          {itinerary.notes}
                        </p>
                      </div>
                    )}
                  </CardContent>
                </Card>
                <div className="p-8 bg-primary/5 rounded-3xl text-center space-y-4">
                  <h3 className="text-xl font-bold text-primary">Happy with this draft?</h3>
                  <p className="text-muted-foreground">Contact our support team to get final B2B net rates for this specific plan.</p>
                  <Button asChild className="rounded-full px-8">
                    <a href="/contact">Request Net Pricing Now</a>
                  </Button>
                </div>
              </div>
            ) : (
              <div className="h-full flex flex-col items-center justify-center text-center p-12 bg-muted/30 rounded-3xl border-2 border-dashed">
                <Plane className="h-16 w-16 text-muted-foreground mb-6 opacity-20" />
                <h3 className="text-2xl font-semibold text-muted-foreground mb-2">No Itinerary Drafted Yet</h3>
                <p className="text-muted-foreground max-w-sm">Fill out the form on the left to generate a professional Kerala itinerary using our AI assistant.</p>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
