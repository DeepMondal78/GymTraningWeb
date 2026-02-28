import { useRef } from "react";
import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { Check } from "lucide-react";
import { GymButton } from "../ui/button-gym";
import { cn } from "@/lib/utils";

gsap.registerPlugin(ScrollTrigger);

const plans = [
  {
    name: "Basic",
    price: "499",
    period: "/mo",
    description: "Perfect for beginners starting their journey.",
    features: [
      "Access to gym equipment",
      "Locker room access",
      "1 Group class per week",
      "Free WiFi"
    ],
    highlight: false,
  },
  {
    name: "Pro",
    price: "799",
    period: "/mo",
    description: "The ideal plan for dedicated fitness enthusiasts.",
    features: [
      "Full gym access 24/7",
      "Unlimited group classes",
      "1 PT session per month",
      "Sauna & Spa access",
      "Nutritional guidance app"
    ],
    highlight: true,
  },
  {
    name: "Elite",
    price: "999",
    period: "/mo",
    description: "Complete VIP experience with personalized coaching.",
    features: [
      "Full gym access 24/7",
      "Unlimited group classes",
      "Weekly PT sessions",
      "Sauna & Spa access",
      "Custom diet plan",
      "Free protein shakes"
    ],
    highlight: false,
  }
];

export function Memberships() {
  const containerRef = useRef<HTMLElement>(null);

  useGSAP(() => {
    gsap.fromTo(".pricing-card", 
      { y: 50, opacity: 0 },
      { 
        y: 0, 
        opacity: 1, 
        duration: 0.6, 
        stagger: 0.2, 
        ease: "power2.out",
        scrollTrigger: {
          trigger: ".pricing-grid",
          start: "top 80%",
        }
      }
    );
  }, { scope: containerRef });

  return (
    <section id="memberships" ref={containerRef} className="py-24 bg-background relative overflow-hidden">
      {/* Abstract Background Element */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-primary/5 rounded-full blur-[120px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        <div className="text-center max-w-3xl mx-auto mb-16">
          <h4 className="text-primary font-display font-bold tracking-widest uppercase mb-2">Pricing Plans</h4>
          <h2 className="text-4xl md:text-5xl font-display font-bold text-white mb-6">
            CHOOSE YOUR <span className="text-stroke">MEMBERSHIP</span>
          </h2>
        </div>

        <div className="pricing-grid grid md:grid-cols-3 gap-8 items-center max-w-5xl mx-auto">
          {plans.map((plan, idx) => (
            <div 
              key={idx}
              className={cn(
                "pricing-card p-8 rounded-sm transition-transform duration-300 hover:-translate-y-2 relative",
                plan.highlight 
                  ? "bg-card border-2 border-primary shadow-[0_0_30px_rgba(204,255,0,0.15)] transform md:-translate-y-4" 
                  : "bg-black border border-white/10"
              )}
            >
              {plan.highlight && (
                <div className="absolute top-0 left-1/2 -translate-x-1/2 -translate-y-1/2 bg-primary text-black font-display font-bold uppercase tracking-wider px-4 py-1 text-sm clip-path-slant">
                  Recommended
                </div>
              )}
              
              <h3 className="font-display font-bold text-3xl text-white uppercase mb-2">{plan.name}</h3>
              <p className="text-muted-foreground text-sm h-10">{plan.description}</p>
              
              <div className="my-8 flex items-baseline">
                <span className="text-primary font-bold text-3xl">₹</span>
                <span className="text-white font-display font-bold text-6xl leading-none">{plan.price}</span>
                <span className="text-muted-foreground ml-2">{plan.period}</span>
              </div>

              <ul className="space-y-4 mb-8">
                {plan.features.map((feature, i) => (
                  <li key={i} className="flex items-center gap-3 text-gray-300 text-sm">
                    <div className={cn("p-1 rounded-full", plan.highlight ? "bg-primary/20" : "bg-white/5")}>
                      <Check className={cn("w-3 h-3", plan.highlight ? "text-primary" : "text-white")} />
                    </div>
                    {feature}
                  </li>
                ))}
              </ul>

              <a href="#contact" className="block w-full">
                <GymButton 
                  className="w-full" 
                  variant={plan.highlight ? "default" : "outline"}
                >
                  Select Plan
                </GymButton>
              </a>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
}
