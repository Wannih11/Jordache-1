import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

export default function Slide21Community() {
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
    <section id="slide-21" className="slide bg-[var(--cream)] flex items-center">
      <div className="w-full max-w-7xl mx-auto px-8 lg:px-16 py-20">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16 items-center">
          {/* Left - Image */}
          <div ref={imageRef}>
            <img 
              src="/images/community-workshop.jpg" 
              alt="Jordache Confidence Program"
              className="w-full h-auto object-cover"
            />
          </div>
          
          {/* Right - Content */}
          <div ref={textRef}>
            <span className="editorial-caption text-[var(--denim)] mb-4 block">19</span>
            <h2 className="editorial-title text-[var(--charcoal)] text-5xl md:text-6xl lg:text-7xl mb-8">
              COMMUNITY
            </h2>
            
            <div className="mb-8">
              <span className="editorial-caption text-[var(--rust)] mb-2 block">PROGRAM</span>
              <h3 className="font-display text-[var(--charcoal)] text-3xl md:text-4xl">
                Jordache Confidence Program
              </h3>
            </div>
            
            <div className="space-y-6">
              <div className="p-6 bg-white border-l-4 border-[var(--denim)]">
                <h4 className="font-display text-[var(--charcoal)] text-lg font-medium mb-2">Workshops</h4>
                <p className="editorial-body text-[var(--charcoal)]/60 text-sm">
                  Hands-on sessions for personal growth and skill building
                </p>
              </div>
              <div className="p-6 bg-white border-l-4 border-[var(--denim-light)]">
                <h4 className="font-display text-[var(--charcoal)] text-lg font-medium mb-2">Support Network</h4>
                <p className="editorial-body text-[var(--charcoal)]/60 text-sm">
                  Connect with women on similar journeys
                </p>
              </div>
              <div className="p-6 bg-white border-l-4 border-[var(--denim-dark)]">
                <h4 className="font-display text-[var(--charcoal)] text-lg font-medium mb-2">Real Growth</h4>
                <p className="editorial-body text-[var(--charcoal)]/60 text-sm">
                  Measurable progress in confidence and self-awareness
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
      
      {/* Slide number */}
      <div className="absolute bottom-8 right-8">
        <span className="editorial-caption text-[var(--charcoal)]/30">21</span>
      </div>
    </section>
  );
}
