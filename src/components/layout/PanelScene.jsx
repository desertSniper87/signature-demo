import { useRef, useLayoutEffect } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

export function PanelScene({ step, copy, children }) {
  const containerRef = useRef(null);
  
  useLayoutEffect(() => {
    const ctx = gsap.context(() => {
      gsap.fromTo(
        ".interactive-panel-card",
        { opacity: 0, y: 50 },
        {
          opacity: 1,
          y: 0,
          duration: 0.8,
          ease: "power3.out",
          scrollTrigger: {
            trigger: containerRef.current,
            start: "top 80%",
          },
        }
      );
    }, containerRef);
    return () => ctx.revert();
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
