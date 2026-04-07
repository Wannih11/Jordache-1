import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

export default function Slide18Product() {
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
    <section id="slide-18" className="slide bg-[var(--warm-white)] flex items-center">
      <div className="w-full max-w-7xl mx-auto px-8 lg:px-16 py-20">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16 items-center">
          {/* Left - Image */}
          <div ref={imageRef}>
            <img 
              src="/images/denim-detail.jpg" 
              alt="Denim product detail"
              className="w-full h-auto object-cover"
            />
          </div>
          
          {/* Right - Content */}
          <div ref={textRef}>
            <span className="editorial-caption text-[var(--denim)] mb-4 block">16</span>
            <h2 className="editorial-title text-[var(--charcoal)] text-5xl md:text-6xl lg:text-7xl mb-8">
              PRODUCT
            </h2>
            
            <p className="editorial-body text-[var(--charcoal)] text-lg md:text-xl mb-8">
              Jordache denim is designed for real life:
            </p>
            
            <div className="space-y-6">
              <div className="flex items-start gap-4">
                <span className="w-10 h-10 bg-[var(--denim)] text-white flex items-center justify-center font-display text-sm rounded-full">1</span>
                <div>
                  <h4 className="font-display text-[var(--charcoal)] text-lg font-medium">Stretch for movement</h4>
                  <p className="editorial-body text-[var(--charcoal)]/60 text-sm mt-1">Freedom to move through your day</p>
                </div>
              </div>
              <div className="flex items-start gap-4">
                <span className="w-10 h-10 bg-[var(--denim)] text-white flex items-center justify-center font-display text-sm rounded-full">2</span>
                <div>
                  <h4 className="font-display text-[var(--charcoal)] text-lg font-medium">Comfort for everyday wear</h4>
                  <p className="editorial-body text-[var(--charcoal)]/60 text-sm mt-1">All-day comfort that lasts</p>
                </div>
              </div>
              <div className="flex items-start gap-4">
                <span className="w-10 h-10 bg-[var(--denim)] text-white flex items-center justify-center font-display text-sm rounded-full">3</span>
                <div>
                  <h4 className="font-display text-[var(--charcoal)] text-lg font-medium">Reliable fit</h4>
                  <p className="editorial-body text-[var(--charcoal)]/60 text-sm mt-1">Consistent sizing you can trust</p>
                </div>
              </div>
            </div>
            
            <div className="mt-10 pt-6 border-t border-[var(--charcoal)]/10">
              <p className="font-display text-[var(--denim)] text-lg italic">
                The product does not define confidence — it supports it.
              </p>
            </div>
          </div>
        </div>
      </div>
      
      {/* Slide number */}
      <div className="absolute bottom-8 right-8">
        <span className="editorial-caption text-[var(--charcoal)]/30">18</span>
      </div>
    </section>
  );
}
