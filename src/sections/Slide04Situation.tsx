import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

export default function Slide04Situation() {
  const textRef = useRef<HTMLDivElement>(null);
  const imageRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.fromTo(textRef.current,
        { opacity: 0, x: -50 },
        {
          opacity: 1,
          x: 0,
          duration: 0.8,
          ease: 'power2.out',
          scrollTrigger: {
            trigger: textRef.current,
            start: 'top 75%',
            toggleActions: 'play none none reverse',
          }
        }
      );
      gsap.fromTo(imageRef.current,
        { opacity: 0, x: 50 },
        {
          opacity: 1,
          x: 0,
          duration: 0.8,
          ease: 'power2.out',
          delay: 0.2,
          scrollTrigger: {
            trigger: imageRef.current,
            start: 'top 75%',
            toggleActions: 'play none none reverse',
          }
        }
      );
    });
    return () => ctx.revert();
  }, []);

  return (
    <section id="slide-04" className="slide bg-[var(--cream)] flex items-center">
      <div className="w-full max-w-7xl mx-auto px-8 lg:px-16 py-20">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16 items-center">
          {/* Left - Text */}
          <div ref={textRef}>
            <span className="editorial-caption text-[var(--denim)] mb-4 block">02</span>
            <h2 className="editorial-title text-[var(--charcoal)] text-5xl md:text-6xl lg:text-7xl mb-8">
              SITUATION
            </h2>
            
            <div className="space-y-6">
              <div className="flex items-start gap-4">
                <span className="text-[var(--rust)] text-2xl mt-1">—</span>
                <p className="editorial-body text-[var(--charcoal)] text-lg">
                  The denim market is <strong className="font-medium">highly saturated</strong> and driven by fast-changing trends.
                </p>
              </div>
              <div className="flex items-start gap-4">
                <span className="text-[var(--rust)] text-2xl mt-1">—</span>
                <p className="editorial-body text-[var(--charcoal)] text-lg">
                  Consumers are constantly pushed to follow new styles, while fast fashion reduces quality and loyalty.
                </p>
              </div>
              <div className="flex items-start gap-4">
                <span className="text-[var(--rust)] text-2xl mt-1">—</span>
                <p className="editorial-body text-[var(--charcoal)] text-lg">
                  Premium brands remain inaccessible to many.
                </p>
              </div>
              <div className="flex items-start gap-4">
                <span className="text-[var(--rust)] text-2xl mt-1">—</span>
                <p className="editorial-body text-[var(--charcoal)] text-lg">
                  Jordache, despite its strong heritage, currently lacks a clear cultural voice and meaningful differentiation.
                </p>
              </div>
            </div>
            
            <div className="mt-10 p-6 border-l-2 border-[var(--denim)]">
              <p className="font-display text-[var(--denim)] text-xl italic">
                The issue is not product — it is positioning.
              </p>
            </div>
          </div>
          
          {/* Right - Image */}
          <div ref={imageRef} className="relative">
            <img 
              src="/images/situation-denim.jpg" 
              alt="Denim situation"
              className="w-full h-auto object-cover"
            />
          </div>
        </div>
      </div>
      
      {/* Slide number */}
      <div className="absolute bottom-8 right-8">
        <span className="editorial-caption text-[var(--charcoal)]/30">04</span>
      </div>
    </section>
  );
}
