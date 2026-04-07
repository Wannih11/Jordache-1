import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

export default function Slide13Purpose() {
  const col1Ref = useRef<HTMLDivElement>(null);
  const col2Ref = useRef<HTMLDivElement>(null);
  const col3Ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      [col1Ref, col2Ref, col3Ref].forEach((ref, i) => {
        gsap.fromTo(ref.current,
          { opacity: 0, y: 50 },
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
    <section id="slide-13" className="slide bg-[var(--warm-white)] flex items-center">
      <div className="w-full max-w-7xl mx-auto px-8 lg:px-16 py-20">
        <div className="mb-16">
          <span className="editorial-caption text-[var(--denim)] mb-4 block">11</span>
          <h2 className="editorial-title text-[var(--charcoal)] text-5xl md:text-6xl lg:text-7xl">
            PURPOSE / VALUES / DNA
          </h2>
        </div>
        
        {/* Three columns */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 lg:gap-12">
          {/* Purpose */}
          <div ref={col1Ref} className="border-t-2 border-[var(--denim)] pt-8">
            <h3 className="font-display text-[var(--denim)] text-xl editorial-caption mb-6">
              PURPOSE
            </h3>
            <p className="editorial-title text-[var(--charcoal)] text-3xl md:text-4xl">
              To support real confidence.
            </p>
          </div>
          
          {/* Values */}
          <div ref={col2Ref} className="border-t-2 border-[var(--rust)] pt-8">
            <h3 className="font-display text-[var(--rust)] text-xl editorial-caption mb-6">
              VALUES
            </h3>
            <ul className="space-y-4">
              <li className="editorial-body text-[var(--charcoal)] text-lg">
                <span className="text-[var(--rust)]">—</span> Real over perfect
              </li>
              <li className="editorial-body text-[var(--charcoal)] text-lg">
                <span className="text-[var(--rust)]">—</span> Process over outcome
              </li>
              <li className="editorial-body text-[var(--charcoal)] text-lg">
                <span className="text-[var(--rust)]">—</span> Support over pressure
              </li>
              <li className="editorial-body text-[var(--charcoal)] text-lg">
                <span className="text-[var(--rust)]">—</span> Authenticity over trends
              </li>
            </ul>
          </div>
          
          {/* DNA */}
          <div ref={col3Ref} className="border-t-2 border-[var(--charcoal)] pt-8">
            <h3 className="font-display text-[var(--charcoal)] text-xl editorial-caption mb-6">
              DNA
            </h3>
            <ul className="space-y-4">
              <li className="editorial-body text-[var(--charcoal)] text-lg">
                <span className="text-[var(--denim)]">—</span> Bold
              </li>
              <li className="editorial-body text-[var(--charcoal)] text-lg">
                <span className="text-[var(--denim)]">—</span> Real
              </li>
              <li className="editorial-body text-[var(--charcoal)] text-lg">
                <span className="text-[var(--denim)]">—</span> Supportive
              </li>
              <li className="editorial-body text-[var(--charcoal)] text-lg">
                <span className="text-[var(--denim)]">—</span> Grounded
              </li>
              <li className="editorial-body text-[var(--charcoal)] text-lg">
                <span className="text-[var(--denim)]">—</span> Confident, but not performative
              </li>
            </ul>
          </div>
        </div>
      </div>
      
      {/* Slide number */}
      <div className="absolute bottom-8 right-8">
        <span className="editorial-caption text-[var(--charcoal)]/30">13</span>
      </div>
    </section>
  );
}
