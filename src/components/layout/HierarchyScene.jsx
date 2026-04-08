import { useRef, useLayoutEffect } from "react";
import { gsap, ScrollTrigger } from "../../utils/gsap";

export function HierarchyScene({ step, nodes }) {
  const containerRef = useRef(null);
  
  useLayoutEffect(() => {
    const container = containerRef.current;
    if (!container) {
      return undefined;
    }

    const visual = container.querySelector(".hierarchy-visual");
    const textBlocks = container.querySelectorAll(".split-text-block");
    const chainNodes = container.querySelectorAll(".chain-node");
    const chainLines = container.querySelectorAll(".chain-line");
    const disposables = [];

    if (visual) {
      disposables.push(
        ScrollTrigger.create({
          trigger: container,
          start: "top top",
          end: "bottom bottom",
          pin: visual,
          pinSpacing: false,
          scrub: true,
        }),
      );
    }

    textBlocks.forEach((block) => {
      disposables.push(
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
          },
        ),
      );
    });

    if (chainNodes.length) {
      disposables.push(
        gsap.fromTo(
          chainNodes,
          { opacity: 0, scale: 0.8 },
          {
            opacity: 1,
            scale: 1,
            stagger: 0.5,
            scrollTrigger: {
              trigger: container,
              start: "top top",
              end: "+=150%",
              scrub: true,
            },
          },
        ),
      );
    }

    if (chainLines.length) {
      disposables.push(
        gsap.fromTo(
          chainLines,
          { scaleY: 0 },
          {
            scaleY: 1,
            stagger: 0.5,
            transformOrigin: "bottom center",
            scrollTrigger: {
              trigger: container,
              start: "top top",
              end: "+=150%",
              scrub: true,
            },
          },
        ),
      );
    }

    return () => {
      disposables.forEach((item) => item?.kill?.());
    };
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
