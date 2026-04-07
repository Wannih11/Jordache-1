import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import './App.css';

// Import all slide sections
import Slide01Cover from './sections/Slide01Cover';
import Slide02Opening from './sections/Slide02Opening';
import Slide03Approach from './sections/Slide03Approach';
import Slide04Situation from './sections/Slide04Situation';
import Slide05Category from './sections/Slide05Category';
import Slide06Competition from './sections/Slide06Competition';
import Slide07Culture from './sections/Slide07Culture';
import Slide08Consumer from './sections/Slide08Consumer';
import Slide09Ambition from './sections/Slide09Ambition';
import Slide10Target from './sections/Slide10Target';
import Slide11Tension from './sections/Slide11Tension';
import Slide12Strategy from './sections/Slide12Strategy';
import Slide13Purpose from './sections/Slide13Purpose';
import Slide14GoldenCircle from './sections/Slide14GoldenCircle';
import Slide15BigIdea from './sections/Slide15BigIdea';
import Slide16BrandDirection from './sections/Slide16BrandDirection';
import Slide17Architecture from './sections/Slide17Architecture';
import Slide18Product from './sections/Slide18Product';
import Slide19Place from './sections/Slide19Place';
import Slide20Promotion from './sections/Slide20Promotion';
import Slide21Community from './sections/Slide21Community';
import Slide22Manifesto from './sections/Slide22Manifesto';

gsap.registerPlugin(ScrollTrigger);

function App() {
  const mainRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    // Initialize scroll-triggered animations for all slides
    const slides = document.querySelectorAll('.slide-content');
    
    slides.forEach((slide) => {
      gsap.fromTo(slide, 
        { opacity: 0.8, y: 30 },
        {
          opacity: 1,
          y: 0,
          duration: 0.8,
          ease: 'power2.out',
          scrollTrigger: {
            trigger: slide,
            start: 'top 80%',
            end: 'top 30%',
            toggleActions: 'play none none reverse',
          }
        }
      );
    });

    return () => {
      ScrollTrigger.getAll().forEach(trigger => trigger.kill());
    };
  }, []);

  return (
    <div className="relative bg-[var(--warm-white)] min-h-screen overflow-x-hidden">
      {/* Grain overlay */}
      <div className="grain-overlay" />
      
      {/* Main content - Full screen slides */}
      <main ref={mainRef} className="relative">
        <Slide01Cover />
        <Slide02Opening />
        <Slide03Approach />
        <Slide04Situation />
        <Slide05Category />
        <Slide06Competition />
        <Slide07Culture />
        <Slide08Consumer />
        <Slide09Ambition />
        <Slide10Target />
        <Slide11Tension />
        <Slide12Strategy />
        <Slide13Purpose />
        <Slide14GoldenCircle />
        <Slide15BigIdea />
        <Slide16BrandDirection />
        <Slide17Architecture />
        <Slide18Product />
        <Slide19Place />
        <Slide20Promotion />
        <Slide21Community />
        <Slide22Manifesto />
      </main>
      
      {/* Page navigation indicator */}
      <div className="fixed right-8 top-1/2 -translate-y-1/2 z-50 hidden lg:flex flex-col gap-2">
        {Array.from({ length: 22 }).map((_, i) => (
          <a 
            key={i} 
            href={`#slide-${String(i + 1).padStart(2, '0')}`}
            className="w-2 h-2 rounded-full bg-[var(--denim)] opacity-30 hover:opacity-100 transition-opacity"
            aria-label={`Go to slide ${i + 1}`}
          />
        ))}
      </div>
    </div>
  );
}

export default App;
