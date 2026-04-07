import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

export default function Slide12Strategy() {
  const textRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.fromTo(textRef.current,
        { opacity: 0, y: 50 },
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
    <section id="slide-12" className="slide bg-[var(--cream)] flex items-center justify-center">
      <div className="w-full max-w-4xl mx-auto px-8 lg:px-16 py-20 text-center">
        <span className="editorial-caption text-[var(--denim)] mb-8 block">10</span>
        
        <div ref={textRef}>
          <h2 className="editorial-title text-[var(--charcoal)] text-5xl md:text-6xl lg:text-7xl mb-12">
            STRATEGY
          </h2>
          
          <div className="space-y-8">
            <p className="font-display text-[var(--charcoal)] text-2xl md:text-3xl lg:text-4xl leading-relaxed">
              Jordache supports women as they navigate <em className="text-[var(--denim)]">the curves of life</em>.
            </p>
            
            <div className="w-24 h-px bg-[var(--denim)] mx-auto"></div>
            
            <p className="editorial-body text-[var(--charcoal)]/70 text-lg md:text-xl max-w-2xl mx-auto">
              Instead of defining confidence, the brand supports the <strong className="font-medium text-[var(--charcoal)]">process of building it</strong>.
            </p>
          </div>
        </div>
      </div>
      
      {/* Slide number */}
      <div className="absolute bottom-8 right-8">
        <span className="editorial-caption text-[var(--charcoal)]/30">12</span>
      </div>
    </section>
  );
}
