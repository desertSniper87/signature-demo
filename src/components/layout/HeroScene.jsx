import { useRef, useLayoutEffect } from "react";
import { gsap, ScrollTrigger } from "../../utils/gsap";

export function HeroScene({ copy }) {
  const containerRef = useRef(null);
  
  useLayoutEffect(() => {
    const container = containerRef.current;
    if (!container) {
      return undefined;
    }

    const heroDocument = container.querySelector(".hero-document");
    const headlines = container.querySelectorAll(".hero-headline");
    const disposables = [];

    if (heroDocument) {
      const pinTween = gsap.to(heroDocument, {
        scale: 0.8,
        y: 50,
        opacity: 0.5,
        scrollTrigger: {
          trigger: container,
          start: "top top",
          end: "+=100%",
          pin: true,
          scrub: true,
        },
      });
      disposables.push(pinTween);

      const floatTween = gsap.to(heroDocument, {
        y: -15,
        rotation: 2,
        duration: 3,
        yoyo: true,
        repeat: -1,
        ease: "sine.inOut",
      });
      disposables.push(floatTween);
    }

    if (headlines.length) {
      disposables.push(
        gsap.from(headlines, {
          opacity: 0,
          y: 30,
          duration: 1.5,
          stagger: 0.3,
          delay: 0.2,
          ease: "power3.out",
        }),
      );
    }

    return () => {
      disposables.forEach((item) => item?.kill?.());
    };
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
