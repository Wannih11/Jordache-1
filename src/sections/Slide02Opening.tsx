import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

export default function Slide02Opening() {
  const textRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.fromTo(textRef.current,
        { opacity: 0, scale: 0.95 },
        {
          opacity: 1,
          scale: 1,
          duration: 1,
          ease: 'power2.out',
          scrollTrigger: {
            trigger: textRef.current,
            start: 'top 70%',
            toggleActions: 'play none none reverse',
          }
        }
      );
    });
    return () => ctx.revert();
  }, []);

  return (
    <section id="slide-02" className="slide bg-black flex items-center justify-center">
      <div ref={textRef} className="text-center px-8 max-w-4xl">
        <p className="font-display text-white text-3xl md:text-5xl lg:text-6xl leading-tight">
          She's not ready.
          <br />
          <span className="italic font-light">But she shows up anyway.</span>
        </p>
      </div>
      
      {/* Slide number */}
      <div className="absolute bottom-8 right-8">
        <span className="editorial-caption text-white/40">02</span>
      </div>
    </section>
  );
}
