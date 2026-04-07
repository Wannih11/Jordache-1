import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

export default function Slide11Tension() {
  const leftRef = useRef<HTMLDivElement>(null);
  const rightRef = useRef<HTMLDivElement>(null);
  const imageRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.fromTo(leftRef.current,
        { opacity: 0, x: -50 },
        {
          opacity: 1,
          x: 0,
          duration: 0.8,
          ease: 'power2.out',
          scrollTrigger: {
            trigger: leftRef.current,
            start: 'top 75%',
            toggleActions: 'play none none reverse',
          }
        }
      );
      gsap.fromTo(rightRef.current,
        { opacity: 0, x: 50 },
        {
          opacity: 1,
          x: 0,
          duration: 0.8,
          ease: 'power2.out',
          delay: 0.2,
          scrollTrigger: {
            trigger: rightRef.current,
            start: 'top 75%',
            toggleActions: 'play none none reverse',
          }
        }
      );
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
    });
    return () => ctx.revert();
  }, []);

  return (
    <section id="slide-11" className="slide bg-[var(--warm-white)] flex items-center">
      <div className="w-full max-w-7xl mx-auto px-8 lg:px-16 py-20">
        <div className="mb-12">
          <span className="editorial-caption text-[var(--denim)] mb-4 block">09</span>
          <h2 className="editorial-title text-[var(--charcoal)] text-5xl md:text-6xl lg:text-7xl">
            THE TENSION
          </h2>
        </div>
        
        {/* Image */}
        <div ref={imageRef} className="mb-12">
          <img 
            src="/images/tension-abstract.jpg" 
            alt="Tension - expectation vs reality"
            className="w-full h-auto object-cover max-h-[40vh]"
          />
        </div>
        
        {/* Two column comparison */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-0">
          <div ref={leftRef} className="lg:pr-12 lg:border-r border-[var(--charcoal)]/10">
            <h3 className="font-display text-[var(--charcoal)]/60 text-xl md:text-2xl mb-4 editorial-caption">
              EXPECTATION
            </h3>
            <p className="editorial-body text-[var(--charcoal)] text-xl md:text-2xl">
              Confidence is expected to be <em>effortless</em> and <em>immediate</em>.
            </p>
          </div>
          <div ref={rightRef} className="lg:pl-12">
            <h3 className="font-display text-[var(--denim)] text-xl md:text-2xl mb-4 editorial-caption">
              REALITY
            </h3>
            <p className="editorial-body text-[var(--charcoal)] text-xl md:text-2xl">
              Confidence is built through <span className="text-[var(--denim)] font-medium">effort</span>, <span className="text-[var(--denim)] font-medium">discomfort</span>, and <span className="text-[var(--denim)] font-medium">persistence</span>.
            </p>
          </div>
        </div>
      </div>
      
      {/* Slide number */}
      <div className="absolute bottom-8 right-8">
        <span className="editorial-caption text-[var(--charcoal)]/30">11</span>
      </div>
    </section>
  );
}
