import { useRef } from "react";
import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import { GymButton } from "../ui/button-gym";

export function Hero() {
  const containerRef = useRef<HTMLElement>(null);

  useGSAP(() => {
    const tl = gsap.timeline();

    tl.fromTo(
      ".hero-title-line",
      { y: 100, opacity: 0 },
      { y: 0, opacity: 1, duration: 1, stagger: 0.2, ease: "power4.out" }
    )
    .fromTo(
      ".hero-subtitle",
      { opacity: 0, y: 20 },
      { opacity: 1, y: 0, duration: 0.8, ease: "power2.out" },
      "-=0.4"
    )
    .fromTo(
      ".hero-buttons",
      { opacity: 0, scale: 0.9 },
      { opacity: 1, scale: 1, duration: 0.6, ease: "back.out(1.7)" },
      "-=0.2"
    );
  }, { scope: containerRef });

  return (
    <section 
      id="home" 
      ref={containerRef}
      className="relative min-h-screen flex items-center justify-center overflow-hidden clip-path-slant pb-20"
    >
      {/* Background Image with Overlay */}
      <div className="absolute inset-0 z-0">
        {/* landing page hero gym workout weightlifting dark dramatic */}
        <img 
          src="https://images.unsplash.com/photo-1534438327276-14e5300c3a48?q=80&w=2000&auto=format&fit=crop" 
          alt="Gym Hero" 
          className="w-full h-full object-cover object-center"
        />
        {/* Gradient overlays for depth and readability */}
        <div className="absolute inset-0 bg-gradient-to-r from-black via-black/80 to-transparent z-10" />
        <div className="absolute inset-0 bg-gradient-to-t from-background via-transparent to-transparent z-10" />
      </div>

      <div className="relative z-20 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full mt-20">
        <div className="max-w-3xl">
          <div className="overflow-hidden mb-2">
            <h1 className="hero-title-line text-6xl sm:text-7xl md:text-8xl lg:text-9xl font-display font-bold leading-[0.9] text-white">
              TRANSFORM
            </h1>
          </div>
          <div className="overflow-hidden mb-2">
            <h1 className="hero-title-line text-6xl sm:text-7xl md:text-8xl lg:text-9xl font-display font-bold leading-[0.9] text-primary">
              YOUR BODY
            </h1>
          </div>
          <div className="overflow-hidden mb-8">
            <h1 className="hero-title-line text-6xl sm:text-7xl md:text-8xl lg:text-9xl font-display font-bold leading-[0.9] text-stroke">
              YOUR LIFE.
            </h1>
          </div>

          <p className="hero-subtitle text-lg md:text-xl text-gray-300 max-w-xl mb-10 border-l-4 border-primary pl-4">
            Push your limits, break boundaries, and achieve greatness. Join the most hardcore fitness community today.
          </p>

          <div className="hero-buttons flex flex-wrap gap-4">
            <a href="#contact">
              <GymButton size="lg">Start Free Trial</GymButton>
            </a>
            <a href="#services">
              <GymButton variant="outline" size="lg">Explore Classes</GymButton>
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
