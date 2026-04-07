import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

export default function Slide22Manifesto() {
  const linesRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      const lines = linesRef.current?.querySelectorAll('.manifesto-line');
      lines?.forEach((line, i) => {
        gsap.fromTo(line,
          { opacity: 0, y: 30 },
          {
            opacity: 1,
            y: 0,
            duration: 0.8,
            ease: 'power2.out',
            delay: i * 0.2,
            scrollTrigger: {
              trigger: linesRef.current,
              start: 'top 70%',
              toggleActions: 'play none none reverse',
            }
          }
        );
      });
    });
    return () => ctx.revert();
  }, []);

  return (
    <section id="slide-22" className="slide bg-black flex items-center justify-center">
      <div className="w-full max-w-4xl mx-auto px-8 lg:px-16 py-20">
        <span className="editorial-caption text-white/40 mb-12 block text-center">20</span>
        
        <div ref={linesRef} className="text-center space-y-8">
          <div className="manifesto-line">
            <p className="font-display text-white text-2xl md:text-4xl lg:text-5xl leading-relaxed">
              Confidence isn't something you're given.
            </p>
          </div>
          
          <div className="manifesto-line">
            <p className="font-display text-[var(--denim)] text-2xl md:text-4xl lg:text-5xl leading-relaxed italic">
              It's something you build.
            </p>
          </div>
          
          <div className="manifesto-line py-8">
            <div className="w-16 h-px bg-white/30 mx-auto"></div>
          </div>
          
          <div className="manifesto-line">
            <p className="editorial-body text-white/70 text-lg md:text-xl">
              Through doubt.
            </p>
          </div>
          
          <div className="manifesto-line">
            <p className="editorial-body text-white/70 text-lg md:text-xl">
              Through effort.
            </p>
          </div>
          
          <div className="manifesto-line">
            <p className="editorial-body text-white/70 text-lg md:text-xl">
              Through showing up — even when you don't feel ready.
            </p>
          </div>
          
          <div className="manifesto-line py-8">
            <div className="w-16 h-px bg-white/30 mx-auto"></div>
          </div>
          
          <div className="manifesto-line">
            <p className="font-display text-white text-xl md:text-2xl lg:text-3xl leading-relaxed">
              Life doesn't move in straight lines.
            </p>
          </div>
          
          <div className="manifesto-line">
            <p className="font-display text-white text-xl md:text-2xl lg:text-3xl leading-relaxed">
              It <em className="text-[var(--denim)]">curves</em>.
            </p>
          </div>
          
          <div className="manifesto-line py-8">
            <div className="w-16 h-px bg-white/30 mx-auto"></div>
          </div>
          
          <div className="manifesto-line">
            <p className="editorial-body text-white/70 text-lg md:text-xl">
              You don't have to be perfect to move forward.
            </p>
          </div>
          
          <div className="manifesto-line">
            <p className="editorial-body text-white/70 text-lg md:text-xl">
              Jordache doesn't define you.
            </p>
          </div>
          
          <div className="manifesto-line">
            <p className="editorial-body text-white/70 text-lg md:text-xl">
              It <strong className="text-white">supports</strong> you.
            </p>
          </div>
          
          <div className="manifesto-line pt-12">
            <p className="font-display text-[var(--denim)] text-3xl md:text-5xl lg:text-6xl italic">
              Embrace the curves.
            </p>
          </div>
        </div>
        
        {/* Brand signature */}
        <div className="mt-20 pt-8 border-t border-white/10 text-center">
          <p className="font-display text-white text-2xl md:text-3xl tracking-wider">
            JORDACHE
          </p>
        </div>
      </div>
      
      {/* Slide number */}
      <div className="absolute bottom-8 right-8">
        <span className="editorial-caption text-white/20">22</span>
      </div>
    </section>
  );
}
