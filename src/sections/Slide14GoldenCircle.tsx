import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

export default function Slide14GoldenCircle() {
  const whyRef = useRef<HTMLDivElement>(null);
  const howRef = useRef<HTMLDivElement>(null);
  const whatRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      [whyRef, howRef, whatRef].forEach((ref, i) => {
        gsap.fromTo(ref.current,
          { opacity: 0, y: 40 },
          {
            opacity: 1,
            y: 0,
            duration: 0.8,
            ease: 'power2.out',
            delay: i * 0.15,
            scrollTrigger: {
              trigger: ref.current,
              start: 'top 75%',
              toggleActions: 'play none none reverse',
            }
          }
        );
      });
    });
    return () => ctx.revert();
  }, []);

  return (
    <section id="slide-14" className="slide bg-[var(--cream)] flex items-center">
      <div className="w-full max-w-5xl mx-auto px-8 lg:px-16 py-20">
        <div className="mb-16 text-center">
          <span className="editorial-caption text-[var(--denim)] mb-4 block">12</span>
          <h2 className="editorial-title text-[var(--charcoal)] text-5xl md:text-6xl lg:text-7xl">
            GOLDEN CIRCLE
          </h2>
        </div>
        
        {/* Stacked structure */}
        <div className="space-y-8">
          {/* WHY */}
          <div ref={whyRef} className="text-center py-10 px-8 bg-[var(--denim)] text-white">
            <span className="editorial-caption text-white/60 mb-4 block">WHY</span>
            <p className="font-display text-2xl md:text-3xl lg:text-4xl">
              Confidence is <em>built</em>, not given.
            </p>
          </div>
          
          {/* HOW */}
          <div ref={howRef} className="text-center py-10 px-8 border-2 border-[var(--denim)]">
            <span className="editorial-caption text-[var(--denim)] mb-4 block">HOW</span>
            <p className="editorial-body text-[var(--charcoal)] text-xl md:text-2xl">
              By supporting women through real-life experiences.
            </p>
          </div>
          
          {/* WHAT */}
          <div ref={whatRef} className="text-center py-10 px-8 border border-[var(--charcoal)]/20">
            <span className="editorial-caption text-[var(--charcoal)]/60 mb-4 block">WHAT</span>
            <p className="editorial-body text-[var(--charcoal)] text-lg md:text-xl">
              Denim products combined with storytelling, community, and real-world engagement.
            </p>
          </div>
        </div>
      </div>
      
      {/* Slide number */}
      <div className="absolute bottom-8 right-8">
        <span className="editorial-caption text-[var(--charcoal)]/30">14</span>
      </div>
    </section>
  );
}
