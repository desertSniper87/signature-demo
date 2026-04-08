import { useRef, useLayoutEffect } from "react";
import { gsap } from "../../utils/gsap";

export function PanelScene({ step, copy, children }) {
  const containerRef = useRef(null);
  
  useLayoutEffect(() => {
    const container = containerRef.current;
    if (!container) {
      return undefined;
    }

    const panel = container.querySelector(".interactive-panel-card");
    if (!panel) {
      return undefined;
    }

    const tween = gsap.fromTo(
      panel,
      { opacity: 0, y: 50 },
      {
        opacity: 1,
        y: 0,
        duration: 0.8,
        ease: "power3.out",
        scrollTrigger: {
          trigger: container,
          start: "top 80%",
        },
      },
    );

    return () => {
      tween.kill();
    };
  }, []);

  return (
    <section className="panel-scene" ref={containerRef}>
      <div className="interactive-panel-card">
        <div className="panel-header text-center">
            <p className="eyebrow">{copy.demoLabel}</p>
            <h2>{step.title}</h2>
            {step.tldr && <p className="step-tldr mx-auto">{step.tldr}</p>}
        </div>
        <div className="panel-body">
            {children}
        </div>
      </div>
    </section>
  );
}
