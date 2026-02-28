import { useRef } from "react";
import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { cn } from "@/lib/utils";

gsap.registerPlugin(ScrollTrigger);

const images = [
  "https://images.unsplash.com/photo-1540497077202-7c8a3999166f?q=80&w=1470&auto=format&fit=crop",
  "https://images.unsplash.com/photo-1534438327276-14e5300c3a48?q=80&w=1470&auto=format&fit=crop",
  "https://images.unsplash.com/photo-1581009146145-b5ef050c2e1e?q=80&w=1470&auto=format&fit=crop",
  "https://images.unsplash.com/photo-1517836357463-d25dfeac3438?q=80&w=1470&auto=format&fit=crop",
  "https://images.unsplash.com/photo-1596356453261-0d268ee7f0b5?q=80&w=1470&auto=format&fit=crop",
  "https://images.unsplash.com/photo-1574680096145-d05b474e2155?q=80&w=1470&auto=format&fit=crop"
];

export function Gallery() {
  const containerRef = useRef<HTMLElement>(null);

  useGSAP(() => {
    gsap.fromTo(".gallery-item", 
      { opacity: 0, scale: 0.8 },
      { 
        opacity: 1, 
        scale: 1, 
        duration: 0.8, 
        stagger: 0.1, 
        ease: "power2.out",
        scrollTrigger: {
          trigger: ".gallery-grid",
          start: "top 80%",
        }
      }
    );
  }, { scope: containerRef });

  return (
    <section className="py-2 bg-background overflow-hidden" ref={containerRef}>
      {/* Title marquee effect */}
      <div className="py-12 flex whitespace-nowrap overflow-hidden bg-primary mb-2 transform -rotate-2 scale-110">
        <div className="animate-marquee flex items-center">
          {[...Array(6)].map((_, i) => (
            <span key={i} className="font-display font-bold text-6xl text-black uppercase mx-8">
              NO PAIN NO GAIN • 
            </span>
          ))}
        </div>
      </div>

      <div className="gallery-grid grid grid-cols-2 md:grid-cols-3 gap-2 p-2">
        {images.map((src, idx) => (
          <div 
            key={idx} 
            className={cn(
              "gallery-item relative overflow-hidden group bg-card",
              idx === 0 || idx === 3 ? "row-span-2 aspect-[3/4]" : "aspect-square"
            )}
          >
            <img 
              src={src} 
              alt={`Gym interior ${idx + 1}`} 
              className="w-full h-full object-cover grayscale opacity-70 group-hover:grayscale-0 group-hover:opacity-100 group-hover:scale-110 transition-all duration-700"
            />
            <div className="absolute inset-0 bg-primary/20 opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none mix-blend-overlay" />
          </div>
        ))}
      </div>
    </section>
  );
}
