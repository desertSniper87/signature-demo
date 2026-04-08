import { useRef, useLayoutEffect } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

export function HierarchyScene({ step, nodes }) {
  const containerRef = useRef(null);
  
  useLayoutEffect(() => {
    const ctx = gsap.context(() => {
      // Pin the whole chain and draw it step by step
      ScrollTrigger.create({
        trigger: containerRef.current,
        start: "top top",
        end: "+=150%", // Extended scroll area for drawing the chain
        pin: ".hierarchy-visual",
        scrub: true,
      });

      // Animate text blocks
      const textBlocks = gsap.utils.toArray(".split-text-block");
      textBlocks.forEach((block) => {
        gsap.fromTo(
          block,
          { opacity: 0.2, x: -30 },
          {
            opacity: 1,
            x: 0,
            duration: 1,
            scrollTrigger: {
              trigger: block,
              start: "top 70%",
              end: "top 40%",
              scrub: true,
            },
          }
        );
      });

      // Draw lines and reveal nodes
      gsap.fromTo(
        ".chain-node",
        { opacity: 0, scale: 0.8 },
        {
          opacity: 1,
          scale: 1,
          stagger: 0.5,
          scrollTrigger: {
            trigger: containerRef.current,
            start: "top top",
            end: "+=150%",
            scrub: true,
          },
        }
      );

      gsap.fromTo(
        ".chain-line",
        { scaleY: 0 },
        {
          scaleY: 1,
          stagger: 0.5,
          transformOrigin: "bottom center", // Draw upwards
          scrollTrigger: {
            trigger: containerRef.current,
            start: "top top",
            end: "+=150%",
            scrub: true,
          },
        }
      );
    }, containerRef);
    return () => ctx.revert();
  }, []);

  return (
    <section className="hierarchy-scene" ref={containerRef}>
      <div className="hierarchy-content">
        <div className="hierarchy-text">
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
        <div className="hierarchy-visual">
          <div className="chain-container">
            {nodes}
          </div>
        </div>
      </div>
    </section>
  );
}
