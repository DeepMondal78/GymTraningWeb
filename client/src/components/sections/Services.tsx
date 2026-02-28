import { useRef } from "react";
import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { Activity, BicepsFlexed, HeartPulse, ShieldHalf } from "lucide-react";

gsap.registerPlugin(ScrollTrigger);

const services = [
  {
    title: "Weight Lifting",
    description: "Access to premium free weights, squat racks, and machines designed for serious strength training.",
    icon: BicepsFlexed,
    image: "https://images.unsplash.com/photo-1581009146145-b5ef050c2e1e?q=80&w=1470&auto=format&fit=crop"
  },
  {
    title: "Cardio Fitness",
    description: "State-of-the-art treadmills, ellipticals, and rowers to maximize your cardiovascular endurance.",
    icon: HeartPulse,
    image: "https://images.unsplash.com/photo-1534258936925-c58bed479fcb?q=80&w=1470&auto=format&fit=crop"
  },
  {
    title: "CrossFit",
    description: "High-intensity functional movements designed to improve overall physical preparedness.",
    icon: Activity,
    image: "https://images.unsplash.com/photo-1517836357463-d25dfeac3438?q=80&w=1470&auto=format&fit=crop"
  },
  {
    title: "Personal Training",
    description: "1-on-1 coaching customized to your goals, body type, and schedule for maximum results.",
    icon: ShieldHalf,
    image: "https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?q=80&w=1470&auto=format&fit=crop"
  }
];

export function Services() {
  const containerRef = useRef<HTMLElement>(null);

  useGSAP(() => {
    gsap.fromTo(".service-card", 
      { y: 100, opacity: 0 },
      { 
        y: 0, 
        opacity: 1, 
        duration: 0.8, 
        stagger: 0.15, 
        ease: "back.out(1.2)",
        scrollTrigger: {
          trigger: ".services-grid",
          start: "top 75%",
        }
      }
    );
  }, { scope: containerRef });

  return (
    <section id="services" ref={containerRef} className="py-24 bg-card relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <div className="text-center max-w-3xl mx-auto mb-16">
          <h4 className="text-primary font-display font-bold tracking-widest uppercase mb-2">Our Capabilities</h4>
          <h2 className="text-4xl md:text-5xl font-display font-bold text-white mb-6">
            PROGRAMS & <span className="text-stroke">SERVICES</span>
          </h2>
          <p className="text-muted-foreground text-lg">
            We offer a diverse range of fitness disciplines to ensure you never hit a plateau. Find the routine that ignites your passion.
          </p>
        </div>

        <div className="services-grid grid md:grid-cols-2 lg:grid-cols-4 gap-6">
          {services.map((service, idx) => (
            <div 
              key={idx} 
              className="service-card group relative h-[400px] overflow-hidden rounded-sm bg-black"
            >
              {/* Background Image */}
              <div className="absolute inset-0">
                <img 
                  src={service.image} 
                  alt={service.title} 
                  className="w-full h-full object-cover opacity-50 group-hover:opacity-30 group-hover:scale-110 transition-all duration-700"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black via-black/80 to-transparent" />
              </div>

              {/* Content */}
              <div className="absolute inset-0 p-6 flex flex-col justify-end">
                <div className="w-12 h-12 bg-primary/20 backdrop-blur-sm flex items-center justify-center mb-4 border border-primary/50 group-hover:bg-primary group-hover:text-black transition-colors duration-300">
                  <service.icon className="w-6 h-6 text-primary group-hover:text-black" />
                </div>
                
                <h3 className="font-display font-bold text-2xl text-white mb-2 uppercase group-hover:text-primary transition-colors">
                  {service.title}
                </h3>
                
                <div className="h-0 opacity-0 group-hover:h-auto group-hover:opacity-100 transition-all duration-500 overflow-hidden">
                  <p className="text-gray-300 text-sm leading-relaxed mt-2">
                    {service.description}
                  </p>
                  <a href="#contact" className="inline-block mt-4 text-primary font-display font-bold uppercase text-sm tracking-wider hover:text-white transition-colors">
                    Learn More →
                  </a>
                </div>
              </div>
              
              {/* Hover Border Effect */}
              <div className="absolute inset-0 border-2 border-transparent group-hover:border-primary transition-colors duration-300 pointer-events-none" />
            </div>
          ))}
        </div>

      </div>
    </section>
  );
}
