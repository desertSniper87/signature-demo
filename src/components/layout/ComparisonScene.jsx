import { useRef, useLayoutEffect } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

export function ComparisonScene({ step, leftVisual, rightVisual }) {
  const containerRef = useRef(null);
  
  useLayoutEffect(() => {
    const ctx = gsap.context(() => {
      // Split reveal animation
      gsap.fromTo(
        ".comparison-panel",
        { y: 50, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          stagger: 0.2,
          scrollTrigger: {
            trigger: ".comparison-grid",
            start: "top 75%",
            end: "top 40%",
            scrub: true,
          },
        }
      );
      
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
              start: "top 85%",
              end: "top 50%",
              scrub: true,
            },
          }
        );
      });
    }, containerRef);
    return () => ctx.revert();
  }, []);

  return (
    <section className="comparison-scene" ref={containerRef}>
      <div className="comparison-text-container">
          <div className="split-text-block text-center">
            <p className="eyebrow">{step.label} / {step.kicker}</p>
            <h2>{step.title}</h2>
          </div>
          <div className="split-text-block text-center">
            <p>{step.plain}</p>
          </div>
          <div className="split-text-block text-center">
            <p className="scene-prompt">{step.scenePrompt}</p>
          </div>
      </div>
      
      <div className="comparison-grid">
        <div className="comparison-panel valid-panel">
          <div className="panel-header">VALID MATCH</div>
          {leftVisual}
        </div>
        <div className="comparison-panel invalid-panel">
          <div className="panel-header">TAMPERED (INVALID)</div>
          {rightVisual}
        </div>
      </div>
    </section>
  );
}
