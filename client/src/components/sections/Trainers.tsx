import { useRef } from "react";
import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { Instagram, Twitter } from "lucide-react";

gsap.registerPlugin(ScrollTrigger);

const trainers = [
  {
    name: "Marcus Cole",
    role: "Head Coach / Powerlifting",
    image: "https://images.unsplash.com/photo-1567598508481-65985588e295?q=80&w=1470&auto=format&fit=crop"
  },
  {
    name: "Sarah Jenkins",
    role: "CrossFit Specialist",
    image: "https://images.unsplash.com/photo-1611506183940-e4e5781580e5?q=80&w=1470&auto=format&fit=crop"
  },
  {
    name: "David 'Tank' Reed",
    role: "Bodybuilding Expert",
    image: "https://images.unsplash.com/photo-1583454110551-21f2fa2afe61?q=80&w=1470&auto=format&fit=crop"
  }
];

export function Trainers() {
  const containerRef = useRef<HTMLElement>(null);

  useGSAP(() => {
    gsap.fromTo(".trainer-card", 
      { y: 50, opacity: 0, scale: 0.95 },
      { 
        y: 0, 
        opacity: 1, 
        scale: 1,
        duration: 0.8, 
        stagger: 0.2, 
        ease: "power3.out",
        scrollTrigger: {
          trigger: ".trainers-grid",
          start: "top 75%",
        }
      }
    );
  }, { scope: containerRef });

  return (
    <section id="trainers" ref={containerRef} className="py-24 bg-card border-y border-white/5">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <div className="flex flex-col md:flex-row justify-between items-end mb-16 gap-6">
          <div className="max-w-2xl">
            <h4 className="text-primary font-display font-bold tracking-widest uppercase mb-2">Expert Team</h4>
            <h2 className="text-4xl md:text-5xl font-display font-bold text-white leading-none">
              MEET OUR <span className="text-stroke">TRAINERS</span>
            </h2>
          </div>
          <p className="text-muted-foreground max-w-md text-right hidden md:block">
            Learn from the best. Our trainers have decades of combined experience in transforming bodies and building athletes.
          </p>
        </div>

        <div className="trainers-grid grid md:grid-cols-3 gap-8">
          {trainers.map((trainer, idx) => (
            <div key={idx} className="trainer-card group relative overflow-hidden bg-black aspect-[3/4]">
              <img 
                src={trainer.image} 
                alt={trainer.name} 
                className="w-full h-full object-cover object-top grayscale group-hover:grayscale-0 transition-all duration-500"
              />
              
              {/* Gradient overlay */}
              <div className="absolute inset-0 bg-gradient-to-t from-black via-black/40 to-transparent opacity-80" />
              
              {/* Content */}
              <div className="absolute inset-0 p-6 flex flex-col justify-end translate-y-4 group-hover:translate-y-0 transition-transform duration-300">
                <h3 className="font-display font-bold text-3xl text-white uppercase">{trainer.name}</h3>
                <p className="text-primary font-medium text-sm tracking-wider uppercase mb-4">{trainer.role}</p>
                
                {/* Socials - fade in on hover */}
                <div className="flex gap-3 opacity-0 group-hover:opacity-100 transition-opacity duration-300 delay-100">
                  <a href="#" className="w-10 h-10 bg-white/10 backdrop-blur-sm flex items-center justify-center text-white hover:bg-primary hover:text-black transition-colors">
                    <Instagram size={18} />
                  </a>
                  <a href="#" className="w-10 h-10 bg-white/10 backdrop-blur-sm flex items-center justify-center text-white hover:bg-primary hover:text-black transition-colors">
                    <Twitter size={18} />
                  </a>
                </div>
              </div>

              {/* Decorative border */}
              <div className="absolute inset-0 border-2 border-transparent group-hover:border-primary/50 transition-colors duration-500 m-4 pointer-events-none" />
            </div>
          ))}
        </div>

      </div>
    </section>
  );
}
