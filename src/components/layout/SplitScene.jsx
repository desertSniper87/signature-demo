import { useRef, useLayoutEffect } from "react";
import { gsap, ScrollTrigger } from "../../utils/gsap";

export function SplitScene({ step, visualContainer }) {
  const containerRef = useRef(null);
  
  useLayoutEffect(() => {
    const container = containerRef.current;
    if (!container) {
      return undefined;
    }

    const visual = container.querySelector(".split-visual");
    const textBlocks = container.querySelectorAll(".split-text-block");
    const disposables = [];

    if (visual) {
      disposables.push(
        ScrollTrigger.create({
          trigger: container,
          start: "top top",
          end: "bottom bottom",
          pin: visual,
          pinSpacing: true,
          scrub: true,
        }),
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
              start: "top 75%",
              end: "top 40%",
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
    <section className={`split-scene split-scene--${step.id}`} ref={containerRef}>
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
