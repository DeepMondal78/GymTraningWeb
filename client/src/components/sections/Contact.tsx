import { useRef } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { api, type ContactInput } from "@shared/routes";
import { useCreateContact } from "@/hooks/use-contacts";
import { GymButton } from "../ui/button-gym";
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/components/ui/form";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";

gsap.registerPlugin(ScrollTrigger);

export function Contact() {
  const containerRef = useRef<HTMLElement>(null);
  const { mutate: createContact, isPending } = useCreateContact();

  const form = useForm<ContactInput>({
    resolver: zodResolver(api.contacts.create.input),
    defaultValues: {
      name: "",
      email: "",
      phone: "",
      message: "",
    },
  });

  function onSubmit(data: ContactInput) {
    createContact(data, {
      onSuccess: () => form.reset(),
    });
  }

  useGSAP(() => {
    gsap.fromTo(".contact-content > *", 
      { x: -50, opacity: 0 },
      { 
        x: 0, 
        opacity: 1, 
        duration: 0.8, 
        stagger: 0.1, 
        ease: "power2.out",
        scrollTrigger: { trigger: ".contact-grid", start: "top 75%" }
      }
    );
    gsap.fromTo(".contact-form", 
      { x: 50, opacity: 0 },
      { 
        x: 0, 
        opacity: 1, 
        duration: 0.8, 
        ease: "power2.out",
        scrollTrigger: { trigger: ".contact-grid", start: "top 75%" }
      }
    );
  }, { scope: containerRef });

  return (
    <section id="contact" ref={containerRef} className="py-24 bg-background relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <div className="contact-grid grid lg:grid-cols-2 gap-16 items-center">
          
          {/* Left Text / Info */}
          <div className="contact-content space-y-8">
            <div>
              <h4 className="text-primary font-display font-bold tracking-widest uppercase mb-2">Join Us</h4>
              <h2 className="text-4xl md:text-5xl lg:text-6xl font-display font-bold text-white leading-none">
                READY TO <br/><span className="text-stroke text-stroke-primary">COMMIT?</span>
              </h2>
            </div>
            
            <p className="text-muted-foreground text-lg">
              Stop making excuses. Drop us a line to claim your free trial pass, book a personal training consultation, or ask any questions about our facilities.
            </p>

            <div className="bg-card border border-white/5 p-8 relative overflow-hidden">
              <div className="absolute top-0 right-0 w-32 h-32 bg-primary/10 rounded-full blur-3xl" />
              <h3 className="font-display text-2xl text-white mb-4">Location</h3>
              <p className="text-gray-400 mb-2">123 Muscle Street, Fitness City, FC 90210</p>
              <p className="text-gray-400 mb-6">Mon-Sun: 24/7 Access for Members</p>
              
              {/* Fake Map Placeholder */}
              <div className="w-full h-48 bg-black border border-white/10 flex items-center justify-center relative overflow-hidden group">
                <img src="https://images.unsplash.com/photo-1524661135-423995f22d0b?q=80&w=1474&auto=format&fit=crop" className="absolute inset-0 w-full h-full object-cover opacity-30 grayscale" alt="Map bg" />
                <span className="relative z-10 font-display tracking-widest text-white/50 uppercase">Map View (Interactive in prod)</span>
              </div>
            </div>
          </div>

          {/* Right Form */}
          <div className="contact-form bg-card border border-white/10 p-8 md:p-10 relative">
             <div className="absolute top-0 left-0 w-1 h-full bg-primary" />
             <h3 className="font-display font-bold text-3xl text-white uppercase mb-8">Send a Message</h3>
             
             <Form {...form}>
              <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">
                <FormField
                  control={form.control}
                  name="name"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel className="text-gray-400 uppercase tracking-wider text-xs">Full Name</FormLabel>
                      <FormControl>
                        <Input 
                          placeholder="JOHN DOE" 
                          className="bg-black border-white/10 focus-visible:ring-primary text-white h-12 rounded-none" 
                          {...field} 
                        />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />
                
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <FormField
                    control={form.control}
                    name="email"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel className="text-gray-400 uppercase tracking-wider text-xs">Email</FormLabel>
                        <FormControl>
                          <Input 
                            type="email"
                            placeholder="JOHN@EXAMPLE.COM" 
                            className="bg-black border-white/10 focus-visible:ring-primary text-white h-12 rounded-none" 
                            {...field} 
                            value={field.value || ''}
                          />
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />
                  
                  <FormField
                    control={form.control}
                    name="phone"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel className="text-gray-400 uppercase tracking-wider text-xs">Phone</FormLabel>
                        <FormControl>
                          <Input 
                            placeholder="+1 234 567 890" 
                            className="bg-black border-white/10 focus-visible:ring-primary text-white h-12 rounded-none" 
                            {...field} 
                          />
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />
                </div>

                <FormField
                  control={form.control}
                  name="message"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel className="text-gray-400 uppercase tracking-wider text-xs">Message</FormLabel>
                      <FormControl>
                        <Textarea 
                          placeholder="HOW CAN WE HELP YOU?" 
                          className="bg-black border-white/10 focus-visible:ring-primary text-white min-h-[120px] rounded-none resize-none" 
                          {...field} 
                        />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />

                <GymButton type="submit" className="w-full" size="lg" disabled={isPending}>
                  {isPending ? "SENDING..." : "SUBMIT INQUIRY"}
                </GymButton>
              </form>
            </Form>
          </div>

        </div>
      </div>
    </section>
  );
}
