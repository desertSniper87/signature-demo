import { useRef, useLayoutEffect } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

export function SplitScene({ step, visualContainer }) {
  const containerRef = useRef(null);
  
  useLayoutEffect(() => {
    const ctx = gsap.context(() => {
      // Pin the visual side while text scrolls
      ScrollTrigger.create({
        trigger: containerRef.current,
        start: "top top",
        end: "bottom bottom",
        pin: ".split-visual",
      });

      // Reveal text blocks
      const textBlocks = gsap.utils.toArray(".split-text-block");
      textBlocks.forEach((block) => {
        gsap.fromTo(
          block,
          { opacity: 0.2, y: 30 },
          {
            opacity: 1,
            y: 0,
            duration: 1,
            scrollTrigger: {
              trigger: block,
              start: "top 75%",
              end: "top 40%",
              scrub: true,
            },
          }
        );
      });
    }, containerRef);
    return () => ctx.revert();
  }, []);

  return (
    <section className="split-scene" ref={containerRef}>
      <div className="split-content">
        <div className="split-text">
          <div className="split-text-block">
            <p className="eyebrow">{step.label} / {step.kicker}</p>
            <h2>{step.title}</h2>
          </div>
          <div className="split-text-block">
            <p>{step.plain}</p>
          </div>
          <div className="split-text-block">
            <p>{step.intro}</p>
          </div>
          <div className="split-text-block">
            <p className="scene-prompt">{step.scenePrompt}</p>
          </div>
        </div>
        <div className="split-visual">
          {visualContainer}
        </div>
      </div>
    </section>
  );
}
