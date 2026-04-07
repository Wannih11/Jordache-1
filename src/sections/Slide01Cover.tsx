import { useEffect, useRef } from 'react';
import gsap from 'gsap';

export default function Slide01Cover() {
  const titleRef = useRef<HTMLDivElement>(null);
  const subtitleRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.fromTo(titleRef.current,
        { opacity: 0, y: 60 },
        { opacity: 1, y: 0, duration: 1.2, ease: 'power3.out', delay: 0.3 }
      );
      gsap.fromTo(subtitleRef.current,
        { opacity: 0, y: 40 },
        { opacity: 1, y: 0, duration: 1, ease: 'power3.out', delay: 0.6 }
      );
    });
    return () => ctx.revert();
  }, []);

  return (
    <section id="slide-01" className="slide relative h-screen w-full">
      {/* Full screen background image */}
      <div className="absolute inset-0">
        <img 
          src="/images/cover-hero.jpg" 
          alt="Jordache Brand"
          className="w-full h-full object-cover"
        />
        {/* Dark overlay for text readability */}
        <div className="absolute inset-0 bg-black/30" />
      </div>
      
      {/* Content */}
      <div className="relative z-10 h-full flex flex-col justify-center items-center text-center px-8">
        <div ref={titleRef} className="mb-6">
          <h1 className="editorial-title text-white text-6xl md:text-8xl lg:text-9xl tracking-tight">
            JORDACHE
          </h1>
        </div>
        <div ref={subtitleRef}>
          <p className="font-display text-white text-2xl md:text-4xl lg:text-5xl italic font-light tracking-wide">
            Embrace the Curves
          </p>
        </div>
        
        {/* Brand book label */}
        <div className="absolute bottom-12 left-8">
          <span className="editorial-caption text-white/70">BRAND BOOK 2024</span>
        </div>
      </div>
    </section>
  );
}
