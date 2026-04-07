import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

export default function Slide16BrandDirection() {
  const itemsRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      const items = itemsRef.current?.querySelectorAll('.direction-item');
      items?.forEach((item, i) => {
        gsap.fromTo(item,
          { opacity: 0, x: -30 },
          {
            opacity: 1,
            x: 0,
            duration: 0.6,
            ease: 'power2.out',
            delay: i * 0.15,
            scrollTrigger: {
              trigger: itemsRef.current,
              start: 'top 75%',
              toggleActions: 'play none none reverse',
            }
          }
        );
      });
    });
    return () => ctx.revert();
  }, []);

  const directions = [
    { from: 'Denim', to: 'Lifestyle' },
    { from: 'Looking confident', to: 'Building confidence' },
    { from: 'Body-focused', to: 'Life-focused' },
  ];

  return (
    <section id="slide-16" className="slide bg-[var(--warm-white)] flex items-center">
      <div className="w-full max-w-5xl mx-auto px-8 lg:px-16 py-20">
        <div className="mb-16">
          <span className="editorial-caption text-[var(--denim)] mb-4 block">14</span>
          <h2 className="editorial-title text-[var(--charcoal)] text-5xl md:text-6xl lg:text-7xl">
            BRAND DIRECTION
          </h2>
        </div>
        
        <p className="editorial-body text-[var(--charcoal)]/70 text-lg md:text-xl mb-12 max-w-2xl">
          Jordache shifts from a product-focused brand to a lifestyle-driven brand.
        </p>
        
        {/* Direction items */}
        <div ref={itemsRef} className="space-y-8">
          {directions.map((dir, index) => (
            <div key={index} className="direction-item flex items-center gap-6 md:gap-12 py-6 border-b border-[var(--charcoal)]/10">
              <span className="editorial-body text-[var(--charcoal)]/50 text-lg md:text-xl w-40 md:w-56">
                {dir.from}
              </span>
              <div className="flex-1 flex items-center justify-center">
                <svg className="w-12 h-6 text-[var(--denim)]" viewBox="0 0 48 24" fill="none">
                  <path d="M0 12H44M44 12L34 2M44 12L34 22" stroke="currentColor" strokeWidth="2"/>
                </svg>
              </div>
              <span className="editorial-body text-[var(--denim)] text-lg md:text-xl font-medium w-40 md:w-56 text-right">
                {dir.to}
              </span>
            </div>
          ))}
        </div>
      </div>
      
      {/* Slide number */}
      <div className="absolute bottom-8 right-8">
        <span className="editorial-caption text-[var(--charcoal)]/30">16</span>
      </div>
    </section>
  );
}
