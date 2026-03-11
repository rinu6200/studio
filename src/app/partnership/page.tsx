
"use client";

import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Card, CardContent } from "@/components/ui/card";
import { CheckCircle2, TrendingUp, ShieldCheck, HeartHandshake, Briefcase, Zap } from "lucide-react";
import { useToast } from "@/hooks/use-toast";

const PARTNER_BENEFITS = [
  {
    title: "Direct Supplier Rates",
    desc: "Higher margins for your agency with middleman-free pricing on hotels and houseboats.",
    icon: <TrendingUp className="h-6 w-6 text-accent" />
  },
  {
    title: "Verified Local Fleet",
    desc: "Access to well-maintained fleet with polished English/Hindi-speaking drivers.",
    icon: <ShieldCheck className="h-6 w-6 text-accent" />
  },
  {
    title: "24/7 Ground Support",
    desc: "Real-time assistance for your guests, ensuring any on-trip requests are handled instantly.",
    icon: <Zap className="h-6 w-6 text-accent" />
  },
  {
    title: "White-Label Service",
    desc: "Branded welcome boards and unbranded vehicles to keep your brand at the forefront.",
    icon: <Briefcase className="h-6 w-6 text-accent" />
  }
];

export default function Partnership() {
  const { toast } = useToast();
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    setTimeout(() => {
      toast({
        title: "Application Submitted",
        description: "Our B2B team will review your profile and contact you within 24 hours.",
      });
      setIsSubmitting(false);
      (e.target as HTMLFormElement).reset();
    }, 1500);
  };

  return (
    <div className="flex flex-col w-full">
      <section className="bg-primary py-24 text-white">
        <div className="container mx-auto px-4 sm:px-6 text-center space-y-6">
          <h1 className="text-4xl md:text-6xl font-extrabold tracking-tight">Grow Your Travel Business With Us</h1>
          <p className="text-xl text-white/80 max-w-2xl mx-auto">
            Unlock exclusive Kerala inventory and seamless destination management for your agency.
          </p>
        </div>
      </section>

      <section className="py-24 bg-background">
        <div className="container mx-auto px-4 sm:px-6">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-20 items-start">
            {/* Left: Benefits */}
            <div className="space-y-12">
              <div className="space-y-4">
                <h2 className="text-3xl font-bold text-foreground">Why Partner with Tourist DMC?</h2>
                <p className="text-lg text-muted-foreground leading-relaxed">
                  We empower travel businesses worldwide by providing the most reliable, transparent, and innovative destination management services in Kerala.
                </p>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-8">
                {PARTNER_BENEFITS.map((benefit, i) => (
                  <div key={i} className="space-y-4">
                    <div className="p-3 bg-accent/10 rounded-2xl w-fit">{benefit.icon}</div>
                    <h3 className="text-xl font-bold">{benefit.title}</h3>
                    <p className="text-muted-foreground text-sm leading-relaxed">{benefit.desc}</p>
                  </div>
                ))}
              </div>

              <div className="p-8 bg-secondary/50 rounded-3xl border border-secondary">
                <div className="flex items-start gap-4">
                  <HeartHandshake className="h-8 w-8 text-primary shrink-0" />
                  <div className="space-y-2">
                    <h4 className="font-bold text-lg text-primary">Ethical Tourism Commitment</h4>
                    <p className="text-sm text-muted-foreground">We prioritize sustainable and responsible practices, ensuring your clients visit Kerala’s heritage sites with respect and care.</p>
                  </div>
                </div>
              </div>
            </div>

            {/* Right: Registration Form */}
            <Card className="shadow-2xl rounded-[32px] border-none overflow-hidden">
              <div className="bg-primary/5 p-8 border-b">
                <h3 className="text-2xl font-bold text-primary">Partner Registration</h3>
                <p className="text-muted-foreground">Apply for B2B portal access and wholesale rates.</p>
              </div>
              <CardContent className="p-8 lg:p-12">
                <form className="space-y-6" onSubmit={handleSubmit}>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div className="space-y-2">
                      <Label htmlFor="agencyName">Travel Agency Name</Label>
                      <Input id="agencyName" required placeholder="Agency Name" className="py-6" />
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="agencyWebsite">Website (Optional)</Label>
                      <Input id="agencyWebsite" placeholder="www.youragency.com" className="py-6" />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div className="space-y-2">
                      <Label htmlFor="contactPerson">Contact Person Name</Label>
                      <Input id="contactPerson" required placeholder="Full Name" className="py-6" />
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="designation">Designation</Label>
                      <Input id="designation" placeholder="e.g. Director, Manager" className="py-6" />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div className="space-y-2">
                      <Label htmlFor="email">Work Email</Label>
                      <Input id="email" type="email" required placeholder="mail@agency.com" className="py-6" />
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="phone">Phone Number</Label>
                      <Input id="phone" type="tel" required placeholder="+91 00000 00000" className="py-6" />
                    </div>
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="location">City / Country</Label>
                    <Input id="location" required placeholder="Operational Hub" className="py-6" />
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="message">How can we help you?</Label>
                    <Textarea id="message" placeholder="Interested in FIT, MICE, or Group Tours..." className="min-h-[120px]" />
                  </div>

                  <Button type="submit" size="lg" className="w-full text-lg font-bold rounded-full py-8" disabled={isSubmitting}>
                    {isSubmitting ? "Processing Application..." : "Submit Application"}
                  </Button>
                  <p className="text-xs text-center text-muted-foreground">
                    By submitting, you agree to our B2B partnership terms and conditions.
                  </p>
                </form>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>
    </div>
  );
}
