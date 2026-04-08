import { useRef, useLayoutEffect } from "react";
import { gsap } from "../../utils/gsap";

export function ComparisonScene({ step, leftVisual, rightVisual }) {
  const containerRef = useRef(null);
  
  useLayoutEffect(() => {
    const container = containerRef.current;
    if (!container) {
      return undefined;
    }

    const panels = container.querySelectorAll(".comparison-panel");
    const textBlocks = container.querySelectorAll(".split-text-block");
    const grid = container.querySelector(".comparison-grid");
    const disposables = [];

    if (panels.length && grid) {
      disposables.push(
        gsap.fromTo(
          panels,
          { y: 50, opacity: 0 },
          {
            y: 0,
            opacity: 1,
            stagger: 0.2,
            scrollTrigger: {
              trigger: grid,
              start: "top 75%",
              end: "top 40%",
              scrub: true,
            },
          },
        ),
      );
    }

    textBlocks.forEach((block) => {
      disposables.push(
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
          },
        ),
      );
    });

    return () => {
      disposables.forEach((item) => item?.kill?.());
    };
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
