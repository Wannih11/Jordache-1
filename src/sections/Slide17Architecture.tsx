import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

export default function Slide17Architecture() {
  const layersRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      const layers = layersRef.current?.querySelectorAll('.architecture-layer');
      layers?.forEach((layer, i) => {
        gsap.fromTo(layer,
          { opacity: 0, y: 40 },
          {
            opacity: 1,
            y: 0,
            duration: 0.7,
            ease: 'power2.out',
            delay: i * 0.2,
            scrollTrigger: {
              trigger: layersRef.current,
              start: 'top 75%',
              toggleActions: 'play none none reverse',
            }
          }
        );
      });
    });
    return () => ctx.revert();
  }, []);

  const layers = [
    {
      title: 'Product',
      description: 'Supports the body through comfort, flexibility, and real fit',
      color: 'bg-[var(--denim)]'
    },
    {
      title: 'Content',
      description: 'Supports mindset through storytelling and real-life representation',
      color: 'bg-[var(--denim-light)]'
    },
    {
      title: 'Community',
      description: 'Supports growth through participation, shared experiences, and programs',
      color: 'bg-[var(--denim-dark)]'
    }
  ];

  return (
    <section id="slide-17" className="slide bg-[var(--cream)] flex items-center">
      <div className="w-full max-w-4xl mx-auto px-8 lg:px-16 py-20">
        <div className="mb-16 text-center">
          <span className="editorial-caption text-[var(--denim)] mb-4 block">15</span>
          <h2 className="editorial-title text-[var(--charcoal)] text-5xl md:text-6xl lg:text-7xl">
            BRAND ARCHITECTURE
          </h2>
        </div>
        
        {/* Three layers - stacked */}
        <div ref={layersRef} className="space-y-4">
          {layers.map((layer, index) => (
            <div 
              key={layer.title}
              className={`architecture-layer ${layer.color} text-white p-8 md:p-10`}
              style={{ width: `${100 - index * 8}%`, marginLeft: `${index * 4}%` }}
            >
              <h3 className="font-display text-2xl md:text-3xl mb-3">
                {layer.title}
              </h3>
              <p className="editorial-body text-white/80 text-base md:text-lg">
                {layer.description}
              </p>
            </div>
          ))}
        </div>
      </div>
      
      {/* Slide number */}
      <div className="absolute bottom-8 right-8">
        <span className="editorial-caption text-[var(--charcoal)]/30">17</span>
      </div>
    </section>
  );
}
