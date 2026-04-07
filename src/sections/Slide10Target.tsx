import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

export default function Slide10Target() {
  const image1Ref = useRef<HTMLDivElement>(null);
  const image2Ref = useRef<HTMLDivElement>(null);
  const textRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.fromTo(image1Ref.current,
        { opacity: 0, x: -50 },
        {
          opacity: 1,
          x: 0,
          duration: 0.8,
          ease: 'power2.out',
          scrollTrigger: {
            trigger: image1Ref.current,
            start: 'top 75%',
            toggleActions: 'play none none reverse',
          }
        }
      );
      gsap.fromTo(image2Ref.current,
        { opacity: 0, x: 50 },
        {
          opacity: 1,
          x: 0,
          duration: 0.8,
          ease: 'power2.out',
          delay: 0.15,
          scrollTrigger: {
            trigger: image2Ref.current,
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
          delay: 0.3,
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
    <section id="slide-10" className="slide bg-[var(--cream)] flex items-center">
      <div className="w-full max-w-7xl mx-auto px-8 lg:px-16 py-20">
        <div className="mb-12">
          <span className="editorial-caption text-[var(--denim)] mb-4 block">08</span>
          <h2 className="editorial-title text-[var(--charcoal)] text-5xl md:text-6xl lg:text-7xl">
            TARGET
          </h2>
        </div>
        
        {/* Persona images */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-12">
          <div ref={image1Ref} className="relative">
            <img 
              src="/images/persona-1.jpg" 
              alt="Target persona - young woman"
              className="w-full h-[400px] object-cover"
            />
            <div className="absolute bottom-4 left-4 bg-white/90 px-4 py-2">
              <span className="editorial-caption text-[var(--charcoal)]">18-25</span>
            </div>
          </div>
          <div ref={image2Ref} className="relative">
            <img 
              src="/images/persona-2.jpg" 
              alt="Target persona - professional woman"
              className="w-full h-[400px] object-cover"
            />
            <div className="absolute bottom-4 left-4 bg-white/90 px-4 py-2">
              <span className="editorial-caption text-[var(--charcoal)]">30-45</span>
            </div>
          </div>
        </div>
        
        {/* Text content */}
        <div ref={textRef} className="max-w-3xl">
          <p className="editorial-body text-[var(--charcoal)] text-xl md:text-2xl mb-4">
            Women aged <strong className="font-medium">18-45</strong> who are navigating uncertainty and building confidence over time.
          </p>
          <p className="editorial-body text-[var(--denim)] text-lg md:text-xl italic">
            They are not defined by age, but by mindset — they are still figuring things out.
          </p>
        </div>
      </div>
      
      {/* Slide number */}
      <div className="absolute bottom-8 right-8">
        <span className="editorial-caption text-[var(--charcoal)]/30">10</span>
      </div>
    </section>
  );
}
