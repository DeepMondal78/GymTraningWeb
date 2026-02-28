import { useRef } from "react";
import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { Trophy, Users, Dumbbell, Timer } from "lucide-react";
import { GymButton } from "../ui/button-gym";

gsap.registerPlugin(ScrollTrigger);

const stats = [
  { icon: Trophy, value: 15, label: "Years Experience" },
  { icon: Users, value: 5000, label: "Happy Members", suffix: "+" },
  { icon: Dumbbell, value: 50, label: "Expert Trainers" },
  { icon: Timer, value: 24, label: "Hours Open", suffix: "/7" },
];

export function About() {
  const containerRef = useRef<HTMLElement>(null);
  const countersRef = useRef<(HTMLSpanElement | null)[]>([]);

  useGSAP(() => {
    const tl = gsap.timeline({
      scrollTrigger: {
        trigger: containerRef.current,
        start: "top 70%",
      }
    });

    tl.fromTo(".about-text > *", 
      { y: 50, opacity: 0 },
      { y: 0, opacity: 1, duration: 0.8, stagger: 0.2, ease: "power3.out" }
    )
    .fromTo(".about-image",
      { x: 100, opacity: 0, scale: 0.9 },
      { x: 0, opacity: 1, scale: 1, duration: 1, ease: "power3.out" },
      "-=0.8"
    );

    // Number counter animation
    countersRef.current.forEach((counter, i) => {
      if (!counter) return;
      const target = { val: 0 };
      const endValue = stats[i].value;

      gsap.to(target, {
        val: endValue,
        duration: 2,
        ease: "power2.out",
        scrollTrigger: {
          trigger: ".stats-grid",
          start: "top 85%",
        },
        onUpdate: () => {
          if (counter) counter.innerText = Math.floor(target.val).toString();
        }
      });
    });
  }, { scope: containerRef });

  return (
    <section id="about" ref={containerRef} className="py-24 bg-background relative z-10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          
          <div className="about-text space-y-8">
            <div>
              <h4 className="text-primary font-display font-bold tracking-widest uppercase mb-2">Who We Are</h4>
              <h2 className="text-4xl md:text-5xl lg:text-6xl font-display font-bold text-white leading-tight">
                WE BUILD <br/><span className="text-stroke">CHAMPIONS</span>
              </h2>
            </div>
            
            <p className="text-muted-foreground text-lg leading-relaxed">
              IronCore isn't just a gym; it's a sanctuary for those who refuse to settle for average. Founded in 2008, we've dedicated ourselves to providing the absolute best environment, equipment, and expertise for serious fitness enthusiasts.
            </p>
            
            <p className="text-muted-foreground text-lg leading-relaxed">
              Whether you're a seasoned powerlifter, a CrossFit junkie, or just starting your journey, our community will push you to be your absolute best.
            </p>

            <a href="#trainers" className="inline-block">
              <GymButton>Meet Our Trainers</GymButton>
            </a>
          </div>

          <div className="about-image relative">
            <div className="absolute inset-0 bg-primary/20 translate-x-4 translate-y-4 -z-10 rounded-sm" />
            {/* gym equipment battle ropes dark moody */}
            <img 
              src="https://images.unsplash.com/photo-1571019614242-c5c5dee9f50b?q=80&w=1470&auto=format&fit=crop" 
              alt="Gym Equipment" 
              className="w-full h-auto object-cover grayscale hover:grayscale-0 transition-all duration-700 rounded-sm"
            />
            
            {/* Floating Badge */}
            <div className="absolute -bottom-8 -left-8 bg-card border border-white/10 p-6 shadow-2xl flex items-center gap-4">
              <div className="w-16 h-16 bg-primary flex items-center justify-center text-black font-display font-bold text-2xl clip-path-button">
                15+
              </div>
              <div>
                <p className="font-display font-bold text-xl text-white">Years of</p>
                <p className="text-muted-foreground uppercase tracking-wider text-sm">Excellence</p>
              </div>
            </div>
          </div>
        </div>

        {/* Stats Grid */}
        <div className="stats-grid mt-32 grid grid-cols-2 md:grid-cols-4 gap-8">
          {stats.map((stat, index) => (
            <div key={index} className="flex flex-col items-center text-center p-6 border border-white/5 bg-white/[0.02] hover:border-primary/50 transition-colors duration-300 group">
              <stat.icon className="w-12 h-12 text-primary mb-4 group-hover:scale-110 transition-transform duration-300" />
              <h3 className="font-display font-bold text-5xl text-white mb-2">
                <span ref={(el) => (countersRef.current[index] = el)}>0</span>
                {stat.suffix && <span className="text-primary">{stat.suffix}</span>}
              </h3>
              <p className="text-muted-foreground uppercase tracking-wider text-sm font-medium">{stat.label}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
