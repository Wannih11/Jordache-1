import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

export default function Slide09Ambition() {
  const textRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.fromTo(textRef.current,
        { opacity: 0, y: 60 },
        {
          opacity: 1,
          y: 0,
          duration: 1,
          ease: 'power2.out',
          scrollTrigger: {
            trigger: textRef.current,
            start: 'top 70%',
            toggleActions: 'play none none reverse',
          }
        }
      );
    });
    return () => ctx.revert();
  }, []);

  return (
    <section id="slide-09" className="slide bg-[var(--warm-white)] flex items-center justify-center">
      <div className="w-full max-w-5xl mx-auto px-8 lg:px-16 py-20 text-center">
        <span className="editorial-caption text-[var(--denim)] mb-8 block">07</span>
        
        <div ref={textRef}>
          <h2 className="editorial-title text-[var(--charcoal)] text-4xl md:text-6xl lg:text-7xl mb-8">
            OUR AMBITION
          </h2>
          
          <p className="font-display text-[var(--denim)] text-3xl md:text-5xl lg:text-6xl italic leading-tight">
            To become the brand that owns real, lived confidence.
          </p>
          
          <div className="mt-16 pt-8 border-t border-[var(--charcoal)]/10 max-w-3xl mx-auto">
            <p className="editorial-body text-[var(--charcoal)]/70 text-lg md:text-xl">
              Jordache aims to move beyond trend-based fashion and establish itself as a long-term platform that supports women in their everyday lives.
            </p>
          </div>
        </div>
      </div>
      
      {/* Slide number */}
      <div className="absolute bottom-8 right-8">
        <span className="editorial-caption text-[var(--charcoal)]/30">09</span>
      </div>
    </section>
  );
}
