import { useRef, useLayoutEffect } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

export function HeroScene({ copy }) {
  const containerRef = useRef(null);
  
  useLayoutEffect(() => {
    const ctx = gsap.context(() => {
      // Pin the hero scene for a moment as user starts scrolling
      ScrollTrigger.create({
        trigger: containerRef.current,
        start: "top top",
        end: "+=100%", // Pin for 1 viewport height
        pin: true,
        scrub: true,
        animation: gsap.to(".hero-document", {
            scale: 0.8,
            y: 50,
            opacity: 0.5,
        })
      });
      
      // Floating animation for the document
      gsap.to(".hero-document", {
          y: -15,
          rotation: 2,
          duration: 3,
          yoyo: true,
          repeat: -1,
          ease: "sine.inOut"
      });

      // Text fade in
      gsap.from(".hero-headline", {
          opacity: 0,
          y: 30,
          duration: 1.5,
          stagger: 0.3,
          delay: 0.2,
          ease: "power3.out"
      });
    }, containerRef);
    return () => ctx.revert();
  }, []);

  return (
    <section className="hero-scene" ref={containerRef}>
      <div className="hero-content">
        <div className="hero-document">
           {/* Visual anchor for the hook */}
           <div className="pdf-lines" />
           <div className="pdf-lines short" />
           <div className="hook-amounts">
             <span className="hook-amount hook-amount--original">10,000 BDT</span>
             <span className="hook-amount hook-amount--changed">100,000 BDT</span>
           </div>
        </div>
        
        <div className="hero-text-overlay">
            <h1 className="hero-headline">{copy.hookTitleTop}</h1>
            <h2 className="hero-headline">{copy.hookTitleBottom}</h2>
            <p className="hero-headline">{copy.hookBody}</p>
        </div>
      </div>
    </section>
  );
}
