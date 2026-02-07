import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Badge } from "@/components/ui/badge";
import { CheckCircle2, Star, ArrowRight, ShieldCheck, Heart, Users } from "lucide-react";
import { motion } from "framer-motion";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from "@/components/ui/form";
import { useToast } from "@/hooks/use-toast";

// Image Imports
import heroImage from "@assets/generated_images/modern_renovated_kitchen_with_hardwood_floors_and_pendant_lights.png";
import plumbingImage from "@assets/generated_images/luxury_chrome_bathroom_faucet_close_up.png";
import electricalImage from "@assets/generated_images/modern_geometric_ceiling_light_fixture.png";
import flooringImage from "@assets/generated_images/rich_oak_hardwood_flooring_texture.png";
import fixturesImage from "@assets/generated_images/modern_kitchen_farmhouse_sink_and_fixtures.png";
import applianceImage from "@assets/generated_images/modern_stainless_steel_washing_machine_detail.png";

const formSchema = z.object({
  name: z.string().min(2, "Name is required"),
  email: z.string().email("Invalid email address"),
  phone: z.string().optional(),
  zipCode: z.string().min(5, "Zip code is required"),
  service: z.string().min(1, "Please select a service"),
  message: z.string().optional(),
}).refine((data) => data.email || data.phone, {
  message: "Please provide at least one contact method (Email or Phone)",
  path: ["email"],
});

export default function Home() {
  const { toast } = useToast();
  const form = useForm<z.infer<typeof formSchema>>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      name: "",
      email: "",
      phone: "",
      zipCode: "",
      service: "",
      message: "",
    },
  });

  async function onSubmit(values: z.infer<typeof formSchema>) {
    console.log(values);
    
    try {
      const formData = new FormData();
      formData.append("name", values.name);
      formData.append("email", values.email || "");
      formData.append("phone", values.phone || "");
      formData.append("service", values.service);
      formData.append("zipCode", values.zipCode);
      formData.append("message", values.message || "");
      formData.append("_subject", `Website Contact - Greenville Area Property Service`);
      formData.append("_template", "basic");

      const response = await fetch("https://formsubmit.co/ajax/greenvilleareapropertyservice@gmail.com", {
        method: "POST",
        body: formData,
        headers: {
          'Accept': 'application/json'
        }
      });

      if (response.ok) {
        toast({
          title: "Request Sent!",
          description: "We've received your request and will get back to you soon.",
        });
        form.reset();
      } else {
        throw new Error("Form submission failed");
      }
    } catch (error) {
      toast({
        variant: "destructive",
        title: "Submission Error",
        description: "There was a problem sending your request. Please try again.",
      });
    }
  }

  const services = [
    {
      title: "Plumbing Fixtures",
      description: "Installation and repair of high-end faucets, sinks, showers, and modern bathroom hardware.",
      image: plumbingImage,
    },
    {
      title: "Electrical Fixtures",
      description: "Modern lighting installation, chandelier hanging, smart switches, and outlet upgrades.",
      image: electricalImage,
    },
    {
      title: "Flooring",
      description: "Expert installation of hardwood, tile, laminate, and vinyl plank flooring solutions.",
      image: flooringImage,
    },
    {
      title: "Kitchen & Bath",
      description: "Complete fixture updates, vanity installation, and kitchen sink replacements.",
      image: fixturesImage,
    },
    {
      title: "Appliance Repair",
      description: "Diagnosis and repair for washers, dryers, refrigerators, dishwashers, and ranges.",
      image: applianceImage,
    },
  ];

  return (
    <div className="min-h-screen bg-background font-sans">
      <Navbar />

      {/* Hero Section */}
      <section className="relative h-[85vh] flex items-center justify-center overflow-hidden">
        <div className="absolute inset-0 z-0">
          <img 
            src={heroImage} 
            alt="Professional Handyman" 
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-primary/90 to-primary/40" />
        </div>
        
        <div className="container relative z-10 px-4 text-white">
          <motion.div 
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease: "easeOut" }}
            className="max-w-3xl"
          >
            <Badge className="bg-secondary text-secondary-foreground hover:bg-secondary mb-6 px-4 py-1 text-sm font-bold tracking-wider uppercase">
              Community Driven
            </Badge>
            <h1 className="text-5xl md:text-7xl font-bold font-display leading-[1.1] mb-6 tracking-tight">
              CRAFTSMANSHIP WITH A CAUSE
            </h1>
            <p className="text-lg md:text-xl text-white/90 mb-8 max-w-2xl leading-relaxed">
              Every project you book with AGAPEService helps fund sliding-scale repairs for elderly and disabled neighbors in our community.
            </p>
            <div className="flex flex-col sm:flex-row gap-4">
              <Button 
                size="lg" 
                className="bg-secondary text-secondary-foreground hover:bg-secondary/90 font-bold uppercase tracking-wide text-base h-14 px-8"
                onClick={() => document.getElementById('request-form')?.scrollIntoView({ behavior: 'smooth' })}
              >
                Request Service
              </Button>
              <Button 
                size="lg" 
                variant="outline" 
                className="text-white border-white hover:bg-white hover:text-primary font-bold uppercase tracking-wide text-base h-14 px-8"
                onClick={() => document.getElementById('services')?.scrollIntoView({ behavior: 'smooth' })}
              >
                View Our Services
              </Button>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Trust Indicators */}
      <section className="bg-muted py-12 border-b">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="flex items-center gap-4 p-4">
              <div className="bg-white p-3 rounded-full shadow-sm">
                <Heart className="h-8 w-8 text-primary" />
              </div>
              <div>
                <h3 className="font-bold text-lg font-display uppercase">Community Impact</h3>
                <p className="text-muted-foreground text-sm">Profits support sliding scale services.</p>
              </div>
            </div>
            <div className="flex items-center gap-4 p-4">
              <div className="bg-white p-3 rounded-full shadow-sm">
                <ShieldCheck className="h-8 w-8 text-primary" />
              </div>
              <div>
                <h3 className="font-bold text-lg font-display uppercase">Trusted Quality</h3>
                <p className="text-muted-foreground text-sm">Expert work you can rely on.</p>
              </div>
            </div>
            <div className="flex items-center gap-4 p-4">
              <div className="bg-white p-3 rounded-full shadow-sm">
                <Users className="h-8 w-8 text-primary" />
              </div>
              <div>
                <h3 className="font-bold text-lg font-display uppercase">Personal Service</h3>
                <p className="text-muted-foreground text-sm">Direct work with the owner.</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Services Section */}
      <section id="services" className="py-24 bg-background">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold font-display text-primary mb-4">OUR EXPERTISE</h2>
            <div className="h-1 w-20 bg-secondary mx-auto mb-6" />
            <p className="text-muted-foreground max-w-2xl mx-auto text-lg">
              We handle the tough jobs so you don't have to. Comprehensive home maintenance solutions.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {services.map((service, index) => (
              <motion.div
                key={index}
                whileHover={{ y: -10 }}
                transition={{ type: "spring", stiffness: 300 }}
              >
                <Card className="overflow-hidden border-none shadow-lg h-full group">
                  <div className="relative h-64 overflow-hidden">
                    <img 
                      src={service.image} 
                      alt={service.title} 
                      className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/80 to-transparent opacity-80" />
                    <div className="absolute bottom-4 left-4 text-white">
                      <h3 className="text-2xl font-bold font-display uppercase tracking-wide">{service.title}</h3>
                    </div>
                  </div>
                  <CardContent className="p-6 bg-card">
                    <p className="text-muted-foreground mb-4 leading-relaxed">
                      {service.description}
                    </p>
                  </CardContent>
                </Card>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* About Section */}
      <section id="about" className="py-24 bg-muted/30">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto text-center">
            <h2 className="text-4xl md:text-5xl font-bold font-display text-primary mb-8">OUR STORY</h2>
            <div className="bg-white p-8 md:p-12 rounded-lg shadow-sm border border-border">
              <p className="text-xl leading-relaxed text-foreground/80 mb-6 font-medium">
                "I have spent over three decades working in the craftsman and mechanical trades associated with home maintenance and repairs. I founded AGAPEService driven by a vision to do more than just fix houses."
              </p>
              <div className="h-px w-full bg-border my-8" />
              <p className="text-lg leading-relaxed text-muted-foreground text-left">
                Throughout my career, I saw a growing need for more affordable service for all homeowners. But beyond that, I witnessed a dire need to make repairs possible for our most vulnerable neighbors—elderly residents on fixed incomes, families in financial distress due to economic crisis, and individuals for whom essential tasks are impossible due to physical disabilities.
                <br /><br />
                These essential maintenance tasks are often taken for granted, but for many, they are significant barriers to safe living. AGAPEService exists to bridge this gap, using professional craftsmanship to serve the entire community.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* CTA / Why Choose Us */}
      <section className="py-24 bg-primary text-primary-foreground relative overflow-hidden">
        {/* Abstract background pattern */}
        <div className="absolute inset-0 opacity-10 pointer-events-none" style={{ backgroundImage: "radial-gradient(#ffffff 1px, transparent 1px)", backgroundSize: "30px 30px" }}></div>
        
        <div className="container mx-auto px-4 relative z-10">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            <div>
              <h2 className="text-4xl md:text-5xl font-bold font-display mb-6">HIRE A PRO.<br/>HELP A NEIGHBOR.</h2>
              <p className="text-primary-foreground/80 text-lg mb-8 leading-relaxed">
                We believe that safe housing is a right, not a privilege. Your project directly subsidizes essential repairs for elderly and disabled residents in our area.
                <br/><br/>
                We service requests directly, though we cannot accept every project. If your work is chosen to be serviced by AGAPEService, we will contact you. Otherwise, we will provide the service of helping you find a company that can meet your needs at no cost to you.
              </p>
              <ul className="space-y-4 mb-8">
                {[
                  "Quality Guaranteed",
                  "Transparent Upfront Pricing",
                  "Socially Responsible Business Model",
                ].map((item, i) => (
                  <li key={i} className="flex items-center gap-3 font-medium">
                    <CheckCircle2 className="text-secondary h-6 w-6 shrink-0" />
                    {item}
                  </li>
                ))}
              </ul>
              <p className="font-medium text-white/90 italic">
                Please only make one request and we will try to be in touch within one full business day.
              </p>
            </div>
            <div className="relative" id="request-form">
              <div className="absolute -inset-4 bg-secondary/20 rounded-xl blur-2xl transform rotate-3"></div>
              <Card className="relative bg-white text-foreground p-8 shadow-2xl border-none">
                <h3 className="text-2xl font-bold font-display text-primary mb-6">REQUEST A QUOTE</h3>
                <Form {...form}>
                  <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-4">
                    <FormField
                      control={form.control}
                      name="name"
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel>Full Name</FormLabel>
                          <FormControl>
                            <Input placeholder="John Doe" {...field} className="bg-gray-50" />
                          </FormControl>
                          <FormMessage />
                        </FormItem>
                      )}
                    />
                    <FormField
                      control={form.control}
                      name="email"
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel>Email Address</FormLabel>
                          <FormControl>
                            <Input placeholder="john@example.com" {...field} className="bg-gray-50" />
                          </FormControl>
                          <p className="text-[0.8rem] text-muted-foreground">
                            We'll email you a confirmation and follow up
                          </p>
                          <FormMessage />
                        </FormItem>
                      )}
                    />
                    <div className="text-center text-xs font-bold text-muted-foreground py-2">OR</div>
                    <FormField
                      control={form.control}
                      name="phone"
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel>Phone Number</FormLabel>
                          <FormControl>
                            <Input placeholder="(555) 123-4567" {...field} className="bg-gray-50" />
                          </FormControl>
                          <p className="text-[0.8rem] text-muted-foreground">
                            We'll call or text this number to follow up
                          </p>
                          <FormMessage />
                        </FormItem>
                      )}
                    />
                    <div className="p-3 bg-blue-50 border-l-4 border-primary rounded-r-md">
                      <p className="text-sm font-medium text-blue-900">
                        Contact Preference: Provide email, phone, or both. At least one is required.
                      </p>
                    </div>
                    <FormField
                      control={form.control}
                      name="zipCode"
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel>Zip Code</FormLabel>
                          <FormControl>
                            <Input placeholder="12345" {...field} className="bg-gray-50" />
                          </FormControl>
                          <FormMessage />
                        </FormItem>
                      )}
                    />
                    <FormField
                      control={form.control}
                      name="service"
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel>Service Needed</FormLabel>
                          <Select onValueChange={field.onChange} defaultValue={field.value}>
                            <FormControl>
                              <SelectTrigger className="bg-gray-50">
                                <SelectValue placeholder="Select a service" />
                              </SelectTrigger>
                            </FormControl>
                            <SelectContent>
                              <SelectItem value="lawn_care">Lawn Care & Maintenance</SelectItem>
                              <SelectItem value="landscaping">Landscaping Design</SelectItem>
                              <SelectItem value="pressure_washing">Pressure Washing</SelectItem>
                              <SelectItem value="gutter_cleaning">Gutter Cleaning</SelectItem>
                              <SelectItem value="property_cleanup">Property Cleanup</SelectItem>
                              <SelectItem value="make_ready_cleaning">Make-Ready Cleaning</SelectItem>
                              <SelectItem value="electrical">Electrical Services</SelectItem>
                              <SelectItem value="plumbing">Plumbing Services</SelectItem>
                              <SelectItem value="snow_removal">Snow Removal</SelectItem>
                              <SelectItem value="other">Other Service</SelectItem>
                            </SelectContent>
                          </Select>
                          <FormMessage />
                        </FormItem>
                      )}
                    />
                    <FormField
                      control={form.control}
                      name="message"
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel>Project Details</FormLabel>
                          <FormControl>
                            <Textarea 
                              placeholder="Tell us about your project..." 
                              className="min-h-[100px] bg-gray-50" 
                              {...field} 
                            />
                          </FormControl>
                          <FormMessage />
                        </FormItem>
                      )}
                    />
                    <Button type="submit" className="w-full bg-secondary text-secondary-foreground hover:bg-secondary/90 font-bold uppercase tracking-wide py-6">
                      Send Request
                    </Button>
                  </form>
                </Form>
              </Card>
            </div>
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section id="reviews" className="py-24 bg-muted/50">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold font-display text-primary mb-4">CLIENT TESTIMONIALS</h2>
            <div className="h-1 w-20 bg-secondary mx-auto" />
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              {
                name: "Sarah Jenkins",
                role: "Homeowner",
                quote: "AGAPEService fixed a complex plumbing issue that two other companies couldn't figure out. Professional, clean, and fast.",
                stars: 5
              },
              {
                name: "Michael Torres",
                role: "Small Business Owner",
                quote: "I use AGAPEService for all maintenance at my restaurant. Their technicians are top-notch and always arrive on time.",
                stars: 5
              },
              {
                name: "David Chen",
                role: "Real Estate Agent",
                quote: "My go-to recommendation for clients preparing to sell. The carpentry work they did on a deck repair was flawless.",
                stars: 5
              }
            ].map((review, i) => (
              <Card key={i} className="border-none shadow-md bg-white">
                <CardContent className="p-8">
                  <div className="flex gap-1 text-secondary mb-4">
                    {[...Array(review.stars)].map((_, i) => (
                      <Star key={i} className="h-5 w-5 fill-current" />
                    ))}
                  </div>
                  <p className="text-foreground/80 italic mb-6 text-lg">"{review.quote}"</p>
                  <div>
                    <p className="font-bold text-primary font-display uppercase tracking-wide">{review.name}</p>
                    <p className="text-sm text-muted-foreground">{review.role}</p>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
}
