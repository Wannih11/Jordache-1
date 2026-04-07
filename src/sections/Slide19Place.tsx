import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

export default function Slide19Place() {
  const imagesRef = useRef<HTMLDivElement>(null);
  const textRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      const images = imagesRef.current?.querySelectorAll('.place-image');
      images?.forEach((img, i) => {
        gsap.fromTo(img,
          { opacity: 0, y: 40 },
          {
            opacity: 1,
            y: 0,
            duration: 0.7,
            ease: 'power2.out',
            delay: i * 0.15,
            scrollTrigger: {
              trigger: imagesRef.current,
              start: 'top 75%',
              toggleActions: 'play none none reverse',
            }
          }
        );
      });
      gsap.fromTo(textRef.current,
        { opacity: 0, y: 30 },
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

  const places = [
    { image: '/images/life-campus.jpg', label: 'Campus' },
    { image: '/images/life-work.jpg', label: 'Workplace' },
    { image: '/images/life-daily.jpg', label: 'Daily Life' },
  ];

  return (
    <section id="slide-19" className="slide bg-[var(--cream)] flex items-center">
      <div className="w-full max-w-7xl mx-auto px-8 lg:px-16 py-20">
        <div className="mb-12">
          <span className="editorial-caption text-[var(--denim)] mb-4 block">17</span>
          <h2 className="editorial-title text-[var(--charcoal)] text-5xl md:text-6xl lg:text-7xl">
            PLACE
          </h2>
        </div>
        
        {/* Three images */}
        <div ref={imagesRef} className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-12">
          {places.map((place) => (
            <div key={place.label} className="place-image relative">
              <img 
                src={place.image} 
                alt={place.label}
                className="w-full h-[300px] object-cover"
              />
              <div className="absolute bottom-4 left-4 bg-white/90 px-4 py-2">
                <span className="editorial-caption text-[var(--charcoal)]">{place.label}</span>
              </div>
            </div>
          ))}
        </div>
        
        {/* Text content */}
        <div ref={textRef} className="text-center max-w-2xl mx-auto">
          <p className="editorial-body text-[var(--charcoal)] text-xl md:text-2xl mb-4">
            Jordache appears where confidence is built.
          </p>
          <p className="editorial-body text-[var(--charcoal)]/60 text-lg">
            The brand exists in real-life moments, not just retail spaces.
          </p>
        </div>
      </div>
      
      {/* Slide number */}
      <div className="absolute bottom-8 right-8">
        <span className="editorial-caption text-[var(--charcoal)]/30">19</span>
      </div>
    </section>
  );
}
