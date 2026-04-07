import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

export default function Slide15BigIdea() {
  const textRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.fromTo(textRef.current,
        { opacity: 0, scale: 0.9 },
        {
          opacity: 1,
          scale: 1,
          duration: 1.2,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: textRef.current,
            start: 'top 60%',
            toggleActions: 'play none none reverse',
          }
        }
      );
    });
    return () => ctx.revert();
  }, []);

  return (
    <section id="slide-15" className="slide bg-black flex items-center justify-center">
      <div className="w-full max-w-5xl mx-auto px-8 lg:px-16 py-20 text-center">
        <span className="editorial-caption text-white/40 mb-8 block">13</span>
        
        <div ref={textRef}>
          <h2 className="editorial-title text-white text-6xl md:text-8xl lg:text-9xl leading-none">
            EMBRACE
            <br />
            <span className="italic font-light">THE CURVES</span>
          </h2>
          
          <div className="mt-12 pt-8 border-t border-white/20 max-w-2xl mx-auto">
            <p className="editorial-body text-white/60 text-lg md:text-xl">
              This idea reflects both physical curves and the curves of life — uncertainty, growth, and imperfection.
            </p>
          </div>
        </div>
      </div>
      
      {/* Slide number */}
      <div className="absolute bottom-8 right-8">
        <span className="editorial-caption text-white/20">15</span>
      </div>
    </section>
  );
}
