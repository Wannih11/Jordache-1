import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

export default function Slide20Promotion() {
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
    <section id="slide-20" className="slide bg-[var(--warm-white)] flex items-center">
      <div className="w-full max-w-7xl mx-auto px-8 lg:px-16 py-20">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16 items-center">
          {/* Left - Image (video screenshot style) */}
          <div ref={imageRef}>
            <img 
              src="/images/promotion-video.jpg" 
              alt="Still Showing Up campaign"
              className="w-full h-auto object-cover"
            />
          </div>
          
          {/* Right - Content */}
          <div ref={textRef}>
            <span className="editorial-caption text-[var(--denim)] mb-4 block">18</span>
            <h2 className="editorial-title text-[var(--charcoal)] text-5xl md:text-6xl lg:text-7xl mb-8">
              PROMOTION
            </h2>
            
            <div className="mb-8">
              <span className="editorial-caption text-[var(--rust)] mb-2 block">CAMPAIGN</span>
              <h3 className="font-display text-[var(--charcoal)] text-3xl md:text-4xl italic">
                Still Showing Up
              </h3>
            </div>
            
            <p className="editorial-body text-[var(--charcoal)] text-lg mb-6">
              The campaign focuses on real-life moments where women choose to show up despite uncertainty.
            </p>
            
            <div className="space-y-4">
              <div className="flex items-center gap-4">
                <span className="w-2 h-2 bg-[var(--denim)] rounded-full"></span>
                <p className="editorial-body text-[var(--charcoal)]">Short-form real-life content</p>
              </div>
              <div className="flex items-center gap-4">
                <span className="w-2 h-2 bg-[var(--denim)] rounded-full"></span>
                <p className="editorial-body text-[var(--charcoal)]">User-generated storytelling</p>
              </div>
              <div className="flex items-center gap-4">
                <span className="w-2 h-2 bg-[var(--denim)] rounded-full"></span>
                <p className="editorial-body text-[var(--charcoal)]">Community-driven participation</p>
              </div>
            </div>
          </div>
        </div>
      </div>
      
      {/* Slide number */}
      <div className="absolute bottom-8 right-8">
        <span className="editorial-caption text-[var(--charcoal)]/30">20</span>
      </div>
    </section>
  );
}
