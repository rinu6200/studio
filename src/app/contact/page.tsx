
"use client";

import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Card, CardContent } from "@/components/ui/card";
import { MapPin, Phone, Mail, Globe, MessageSquare, Clock } from "lucide-react";
import { useToast } from "@/hooks/use-toast";

export default function Contact() {
  const { toast } = useToast();
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    setTimeout(() => {
      toast({
        title: "Message Sent",
        description: "Thank you for reaching out. We will respond shortly.",
      });
      setIsSubmitting(false);
      (e.target as HTMLFormElement).reset();
    }, 1500);
  };

  return (
    <div className="flex flex-col w-full">
      <section className="bg-secondary/30 py-24">
        <div className="container mx-auto px-4 sm:px-6 text-center space-y-6">
          <h1 className="text-4xl md:text-5xl font-extrabold text-primary">Get in Touch</h1>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
            Our expert team is ready to assist you with all your Kerala travel requirements.
          </p>
        </div>
      </section>

      <section className="py-24 bg-background">
        <div className="container mx-auto px-4 sm:px-6">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-16">
            {/* Contact Info */}
            <div className="lg:col-span-5 space-y-12">
              <div className="space-y-8">
                <div className="flex gap-6">
                  <div className="h-14 w-14 rounded-2xl bg-primary/10 flex items-center justify-center shrink-0">
                    <MapPin className="h-6 w-6 text-primary" />
                  </div>
                  <div className="space-y-1">
                    <h3 className="text-xl font-bold">Main Office</h3>
                    <p className="text-muted-foreground leading-relaxed">
                      Quadrant Group LLP, Door No: 66/1909, T A B Road, Kochi-682018, Kerala, India
                    </p>
                  </div>
                </div>

                <div className="flex gap-6">
                  <div className="h-14 w-14 rounded-2xl bg-primary/10 flex items-center justify-center shrink-0">
                    <Phone className="h-6 w-6 text-primary" />
                  </div>
                  <div className="space-y-1">
                    <h3 className="text-xl font-bold">Phone Numbers</h3>
                    <p className="text-muted-foreground">09809700000 / 09605566677</p>
                    <p className="text-muted-foreground">09562719729 / 09946290807</p>
                  </div>
                </div>

                <div className="flex gap-6">
                  <div className="h-14 w-14 rounded-2xl bg-primary/10 flex items-center justify-center shrink-0">
                    <Mail className="h-6 w-6 text-primary" />
                  </div>
                  <div className="space-y-1">
                    <h3 className="text-xl font-bold">Email Support</h3>
                    <p className="text-muted-foreground">mail@touristdmc.com</p>
                  </div>
                </div>

                <div className="flex gap-6">
                  <div className="h-14 w-14 rounded-2xl bg-primary/10 flex items-center justify-center shrink-0">
                    <Clock className="h-6 w-6 text-primary" />
                  </div>
                  <div className="space-y-1">
                    <h3 className="text-xl font-bold">Working Hours</h3>
                    <p className="text-muted-foreground">Mon - Sat: 09:30 AM - 06:30 PM</p>
                    <p className="text-muted-foreground">24/7 Support for Active Tours</p>
                  </div>
                </div>
              </div>

              <div className="bg-primary text-white p-8 rounded-3xl space-y-6">
                <h3 className="text-2xl font-bold">Connect on WhatsApp</h3>
                <p className="text-white/80">Get instant responses for your quick queries and B2B rate requests.</p>
                <Button variant="outline" className="w-full bg-white text-primary border-none font-bold rounded-full py-6">
                  <MessageSquare className="mr-2 h-5 w-5" /> Chat With Us Now
                </Button>
              </div>
            </div>

            {/* Inquiry Form */}
            <div className="lg:col-span-7">
              <Card className="shadow-xl rounded-3xl overflow-hidden border-none bg-white">
                <CardContent className="p-10 lg:p-12">
                  <h3 className="text-2xl font-bold mb-8">Send us an Inquiry</h3>
                  <form className="space-y-6" onSubmit={handleSubmit}>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                      <div className="space-y-2">
                        <Label htmlFor="name">Your Name</Label>
                        <Input id="name" required placeholder="Full Name" className="py-6" />
                      </div>
                      <div className="space-y-2">
                        <Label htmlFor="company">Company Name</Label>
                        <Input id="company" placeholder="Agency or Organization" className="py-6" />
                      </div>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                      <div className="space-y-2">
                        <Label htmlFor="email">Email Address</Label>
                        <Input id="email" type="email" required placeholder="your@email.com" className="py-6" />
                      </div>
                      <div className="space-y-2">
                        <Label htmlFor="phone">Phone Number</Label>
                        <Input id="phone" type="tel" required placeholder="+91 00000 00000" className="py-6" />
                      </div>
                    </div>

                    <div className="space-y-2">
                      <Label htmlFor="message">Your Message</Label>
                      <Textarea id="message" required placeholder="How can we assist you today?" className="min-h-[180px]" />
                    </div>

                    <Button type="submit" size="lg" className="w-full text-lg font-bold rounded-full py-8" disabled={isSubmitting}>
                      {isSubmitting ? "Sending..." : "Send Message"}
                    </Button>
                  </form>
                </CardContent>
              </Card>
            </div>
          </div>
        </div>
      </section>

      {/* Google Map Placeholder Section */}
      <section className="h-[450px] w-full bg-muted flex items-center justify-center overflow-hidden">
        <div className="text-center space-y-4">
          <MapPin className="h-12 w-12 text-primary mx-auto opacity-50" />
          <p className="text-muted-foreground font-medium">Interactive Map Integration for Kochi Head Office</p>
          <p className="text-xs text-muted-foreground">66/1909, T A B Road, Kochi-682018</p>
        </div>
      </section>
    </div>
  );
}
