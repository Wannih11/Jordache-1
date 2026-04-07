import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

export default function Slide03Approach() {
  const leftRef = useRef<HTMLDivElement>(null);
  const rightRef = useRef<HTMLDivElement>(null);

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
    });
    return () => ctx.revert();
  }, []);

  return (
    <section id="slide-03" className="slide bg-[var(--warm-white)] flex items-center">
      <div className="w-full max-w-7xl mx-auto px-8 lg:px-16 py-20">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-24 items-center">
          {/* Left - Title */}
          <div ref={leftRef}>
            <span className="editorial-caption text-[var(--denim)] mb-4 block">01</span>
            <h2 className="editorial-title text-[var(--charcoal)] text-5xl md:text-7xl lg:text-8xl">
              APPROACH
            </h2>
          </div>
          
          {/* Right - Content */}
          <div ref={rightRef}>
            <p className="editorial-body text-[var(--charcoal)] text-lg md:text-xl leading-relaxed">
              Jordache aims to reposition itself from a denim brand into a lifestyle brand that supports real confidence.
            </p>
            <p className="editorial-body text-[var(--charcoal)]/70 text-lg md:text-xl leading-relaxed mt-6">
              Rather than defining what confidence should look like, the brand focuses on supporting women as they navigate real life — with all its uncertainty, pressure, and imperfection.
            </p>
            <p className="editorial-body text-[var(--charcoal)]/70 text-lg md:text-xl leading-relaxed mt-6">
              The objective is to build a brand that is emotionally relevant, culturally grounded, and expressed through real actions, not just messaging.
            </p>
          </div>
        </div>
      </div>
      
      {/* Slide number */}
      <div className="absolute bottom-8 right-8">
        <span className="editorial-caption text-[var(--charcoal)]/30">03</span>
      </div>
    </section>
  );
}
