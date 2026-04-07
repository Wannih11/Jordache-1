import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

export default function Slide07Culture() {
  const imageRef = useRef<HTMLDivElement>(null);
  const textRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.fromTo(imageRef.current,
        { opacity: 0, scale: 0.95 },
        {
          opacity: 1,
          scale: 1,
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
        { opacity: 0, y: 40 },
        {
          opacity: 1,
          y: 0,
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
    <section id="slide-07" className="slide bg-[var(--warm-white)] flex items-center">
      <div className="w-full max-w-7xl mx-auto px-8 lg:px-16 py-20">
        <div className="mb-12">
          <span className="editorial-caption text-[var(--denim)] mb-4 block">05</span>
          <h2 className="editorial-title text-[var(--charcoal)] text-5xl md:text-6xl lg:text-7xl">
            CULTURE
          </h2>
        </div>
        
        {/* Image - Culture contrast */}
        <div ref={imageRef} className="mb-12">
          <img 
            src="/images/culture-contrast.jpg" 
            alt="Culture contrast - perfection vs reality"
            className="w-full h-auto object-cover max-h-[50vh]"
          />
        </div>
        
        {/* Text content */}
        <div ref={textRef} className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          <div>
            <p className="editorial-body text-[var(--charcoal)] text-xl md:text-2xl">
              Modern culture emphasizes <em className="font-display">perfection</em> and self-presentation.
            </p>
            <p className="editorial-body text-[var(--charcoal)]/70 text-lg mt-4">
              Social media creates unrealistic expectations, making confidence appear effortless and universal.
            </p>
          </div>
          <div className="lg:pl-8 lg:border-l border-[var(--charcoal)]/10">
            <p className="editorial-body text-[var(--charcoal)] text-xl md:text-2xl">
              However, <span className="text-[var(--denim)] font-medium">real confidence is inconsistent, emotional, and built over time.</span>
            </p>
            <p className="editorial-body text-[var(--charcoal)]/70 text-lg mt-4">
              This gap between expectation and reality creates a powerful tension.
            </p>
          </div>
        </div>
      </div>
      
      {/* Slide number */}
      <div className="absolute bottom-8 right-8">
        <span className="editorial-caption text-[var(--charcoal)]/30">07</span>
      </div>
    </section>
  );
}
