import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

export default function Slide06Competition() {
  const cardsRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      const cards = cardsRef.current?.querySelectorAll('.competitor-card');
      cards?.forEach((card, i) => {
        gsap.fromTo(card,
          { opacity: 0, y: 50 },
          {
            opacity: 1,
            y: 0,
            duration: 0.6,
            ease: 'power2.out',
            delay: i * 0.15,
            scrollTrigger: {
              trigger: cardsRef.current,
              start: 'top 75%',
              toggleActions: 'play none none reverse',
            }
          }
        );
      });
    });
    return () => ctx.revert();
  }, []);

  const competitors = [
    {
      name: 'Guess',
      positioning: 'Sexy, Aspirational',
      focus: 'Image-driven',
      color: 'border-[var(--rust)]'
    },
    {
      name: 'Calvin Klein',
      positioning: 'Minimal, Premium',
      focus: 'Status-driven',
      color: 'border-[var(--charcoal)]'
    },
    {
      name: 'Zara / H&M',
      positioning: 'Trend-driven, Disposable',
      focus: 'Speed-driven',
      color: 'border-[var(--denim-light)]'
    }
  ];

  return (
    <section id="slide-06" className="slide bg-[var(--cream)] flex items-center">
      <div className="w-full max-w-7xl mx-auto px-8 lg:px-16 py-20">
        <div className="mb-16">
          <span className="editorial-caption text-[var(--denim)] mb-4 block">04</span>
          <h2 className="editorial-title text-[var(--charcoal)] text-5xl md:text-6xl lg:text-7xl">
            COMPETITION
          </h2>
        </div>
        
        <div ref={cardsRef} className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {competitors.map((comp, index) => (
            <div 
              key={comp.name}
              className={`competitor-card p-8 border-t-4 ${comp.color} bg-white`}
              style={{ marginTop: index * 20 }}
            >
              <h3 className="font-display text-[var(--charcoal)] text-2xl md:text-3xl mb-4">
                {comp.name}
              </h3>
              <p className="editorial-body text-[var(--charcoal)]/70 text-lg mb-2">
                {comp.positioning}
              </p>
              <span className="editorial-caption text-[var(--charcoal)]/50">
                {comp.focus}
              </span>
            </div>
          ))}
        </div>
        
        {/* Key insight */}
        <div className="mt-16 text-center">
          <p className="editorial-body text-[var(--charcoal)] text-xl max-w-2xl mx-auto">
            All competitors focus on <em>image, appearance, and trend relevance</em>.
          </p>
          <p className="editorial-body text-[var(--denim)] text-xl md:text-2xl mt-4 font-medium max-w-2xl mx-auto">
            None focus on the emotional process of building confidence.
          </p>
        </div>
      </div>
      
      {/* Slide number */}
      <div className="absolute bottom-8 right-8">
        <span className="editorial-caption text-[var(--charcoal)]/30">06</span>
      </div>
    </section>
  );
}
