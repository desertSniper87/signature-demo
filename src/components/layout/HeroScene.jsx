import { useRef, useLayoutEffect } from "react";
import { gsap, ScrollTrigger } from "../../utils/gsap";

export function HeroScene({ copy }) {
  const containerRef = useRef(null);

  useLayoutEffect(() => {
    const container = containerRef.current;
    if (!container) return undefined;

    const heroDocument = container.querySelector(".hero-document");
    const headlines = container.querySelectorAll(".hero-headline");
    const disposables = [];

    if (heroDocument) {
      // Separate pin from animation — GSAP cannot do both on same scrollTrigger
      const pin = ScrollTrigger.create({
        trigger: container,
        start: "top top",
        end: "+=80%",
        pin: container,
        pinSpacing: true,
      });
      disposables.push(pin);

      // Ambient float (independent of scroll)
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

    // Staggered fade-in for headlines on page load
    if (headlines.length) {
      gsap.set(headlines, { opacity: 0, y: 28 });
      const fadeIn = gsap.to(headlines, {
        opacity: 1,
        y: 0,
        duration: 1.2,
        stagger: 0.22,
        delay: 0.15,
        ease: "power3.out",
      });
      disposables.push(fadeIn);
    }

    return () => disposables.forEach((item) => item?.kill?.());
  }, []);

  return (
    <section className="hero-scene" ref={containerRef}>
      <div className="hero-content">
        <div className="hero-document">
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
