import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

export default function Slide08Consumer() {
  const imageRef = useRef<HTMLDivElement>(null);
  const textRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.fromTo(imageRef.current,
        { opacity: 0, x: -50 },
        {
          opacity: 1,
          x: 0,
          duration: 0.8,
          ease: 'power2.out',
          scrollTrigger: {
            trigger: imageRef.current,
            start: 'top 75%',
            toggleActions: 'play none none reverse',
          }
        }
      );
      gsap.fromTo(textRef.current,
        { opacity: 0, x: 50 },
        {
          opacity: 1,
          x: 0,
          duration: 0.8,
          ease: 'power2.out',
          delay: 0.2,
          scrollTrigger: {
            trigger: textRef.current,
            start: 'top 75%',
            toggleActions: 'play none none reverse',
          }
        }
      );
    });
    return () => ctx.revert();
  }, []);

  return (
    <section id="slide-08" className="slide bg-[var(--cream)] flex items-center">
      <div className="w-full max-w-7xl mx-auto px-8 lg:px-16 py-20">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16 items-center">
          {/* Left - Image */}
          <div ref={imageRef}>
            <img 
              src="/images/consumer-real.jpg" 
              alt="Real consumer moment"
              className="w-full h-auto object-cover"
            />
          </div>
          
          {/* Right - Content */}
          <div ref={textRef}>
            <span className="editorial-caption text-[var(--denim)] mb-4 block">06</span>
            <h2 className="editorial-title text-[var(--charcoal)] text-5xl md:text-6xl lg:text-7xl mb-8">
              CONSUMER
            </h2>
            
            <p className="editorial-body text-[var(--charcoal)] text-xl md:text-2xl mb-8">
              Women today are navigating complex lives.
            </p>
            
            <div className="space-y-6">
              <div className="flex items-start gap-4">
                <span className="w-8 h-8 bg-[var(--denim)] text-white flex items-center justify-center font-display text-sm">1</span>
                <p className="editorial-body text-[var(--charcoal)] text-lg">
                  They balance school, work, relationships, and personal growth
                </p>
              </div>
              <div className="flex items-start gap-4">
                <span className="w-8 h-8 bg-[var(--denim)] text-white flex items-center justify-center font-display text-sm">2</span>
                <p className="editorial-body text-[var(--charcoal)] text-lg">
                  Facing constant pressure to "have it together"
                </p>
              </div>
              <div className="flex items-start gap-4">
                <span className="w-8 h-8 bg-[var(--denim)] text-white flex items-center justify-center font-display text-sm">3</span>
                <p className="editorial-body text-[var(--charcoal)] text-lg">
                  They are not fully confident — they are in the process of becoming
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
      
      {/* Slide number */}
      <div className="absolute bottom-8 right-8">
        <span className="editorial-caption text-[var(--charcoal)]/30">08</span>
      </div>
    </section>
  );
}
