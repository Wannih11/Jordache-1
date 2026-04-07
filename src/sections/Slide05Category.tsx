import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

export default function Slide05Category() {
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
    <section id="slide-05" className="slide bg-[var(--warm-white)] flex items-center">
      <div className="w-full max-w-7xl mx-auto px-8 lg:px-16 py-20">
        <div className="mb-12">
          <span className="editorial-caption text-[var(--denim)] mb-4 block">03</span>
          <h2 className="editorial-title text-[var(--charcoal)] text-5xl md:text-6xl lg:text-7xl">
            THE CATEGORY
          </h2>
        </div>
        
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-0">
          {/* Left - Premium */}
          <div ref={leftRef} className="lg:pr-12 lg:border-r border-[var(--charcoal)]/10">
            <h3 className="font-display text-[var(--denim)] text-2xl md:text-3xl mb-6">
              Premium Brands
            </h3>
            <ul className="space-y-4">
              <li className="editorial-body text-[var(--charcoal)] text-lg flex items-center gap-3">
                <span className="w-2 h-2 bg-[var(--denim)] rounded-full"></span>
                Sell aspiration and status
              </li>
              <li className="editorial-body text-[var(--charcoal)] text-lg flex items-center gap-3">
                <span className="w-2 h-2 bg-[var(--denim)] rounded-full"></span>
                Focus on image and appearance
              </li>
              <li className="editorial-body text-[var(--charcoal)] text-lg flex items-center gap-3">
                <span className="w-2 h-2 bg-[var(--denim)] rounded-full"></span>
                High price points
              </li>
            </ul>
          </div>
          
          {/* Right - Fast Fashion */}
          <div ref={rightRef} className="lg:pl-12">
            <h3 className="font-display text-[var(--rust)] text-2xl md:text-3xl mb-6">
              Fast Fashion
            </h3>
            <ul className="space-y-4">
              <li className="editorial-body text-[var(--charcoal)] text-lg flex items-center gap-3">
                <span className="w-2 h-2 bg-[var(--rust)] rounded-full"></span>
                Sell trends and affordability
              </li>
              <li className="editorial-body text-[var(--charcoal)] text-lg flex items-center gap-3">
                <span className="w-2 h-2 bg-[var(--rust)] rounded-full"></span>
                Disposable consumption
              </li>
              <li className="editorial-body text-[var(--charcoal)] text-lg flex items-center gap-3">
                <span className="w-2 h-2 bg-[var(--rust)] rounded-full"></span>
                Low quality, low loyalty
              </li>
            </ul>
          </div>
        </div>
        
        {/* Insight */}
        <div className="mt-16 pt-8 border-t border-[var(--charcoal)]/10">
          <p className="editorial-body text-[var(--charcoal)] text-xl md:text-2xl text-center max-w-3xl mx-auto">
            Most brands compete on <em className="font-display">how consumers look</em>.
            <br />
            <span className="text-[var(--denim)] font-medium">Very few brands engage with how consumers feel or live.</span>
          </p>
        </div>
      </div>
      
      {/* Slide number */}
      <div className="absolute bottom-8 right-8">
        <span className="editorial-caption text-[var(--charcoal)]/30">05</span>
      </div>
    </section>
  );
}
