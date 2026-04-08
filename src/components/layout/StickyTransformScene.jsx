import { useRef, useLayoutEffect } from "react";
import { gsap, ScrollTrigger } from "../../utils/gsap";

export function StickyTransformScene({ steps, copy, visualComponents }) {
  const containerRef = useRef(null);
  
  const docStep = steps[0];
  const hashStep = steps[1];
  const signStep = steps[2];

  useLayoutEffect(() => {
    const container = containerRef.current;
    if (!container) {
      return undefined;
    }

    const visualContainer = container.querySelector(".sticky-visual-container");
    const textBlocks = container.querySelectorAll(".floating-text-block");
    const visualDoc = container.querySelector(".visual-doc");
    const visualHash = container.querySelector(".visual-hash");
    const visualSign = container.querySelector(".visual-sign");
    const disposables = [];

    if (visualContainer) {
      disposables.push(
        ScrollTrigger.create({
          trigger: container,
          start: "top top",
          end: "bottom bottom",
          pin: visualContainer,
          scrub: true,
        }),
      );
    }

    textBlocks.forEach((block) => {
      disposables.push(
        gsap.fromTo(
          block,
          { opacity: 0.2, y: 50 },
          {
            opacity: 1,
            y: 0,
            duration: 1,
            scrollTrigger: {
              trigger: block,
              start: "top 80%",
              end: "top 40%",
              scrub: true,
            },
          },
        ),
      );
    });

    if (visualDoc && visualHash && visualSign) {
      const timeline = gsap.timeline({
        scrollTrigger: {
          trigger: container,
          start: "10% top",
          end: "90% bottom",
          scrub: true,
        },
      });

      timeline
        .to(visualDoc, { opacity: 0, scale: 0.8, duration: 1 })
        .fromTo(visualHash, { opacity: 0, scale: 1.2 }, { opacity: 1, scale: 1, duration: 1 }, "<")
        .to(visualHash, { opacity: 0, duration: 1 }, "+=0.5")
        .fromTo(visualSign, { opacity: 0, y: 50 }, { opacity: 1, y: 0, duration: 1 }, "<");

      disposables.push(timeline);
    }

    return () => {
      disposables.forEach((item) => item?.kill?.());
    };
  }, []);

  return (
    <section className="sticky-scene-section" ref={containerRef}>
      <div className="sticky-visual-container">
        <div className="visual-anchor">
            <div className="visual-component visual-doc absolute-centered">{visualComponents.doc}</div>
            <div className="visual-component visual-hash absolute-centered" style={{ opacity: 0 }}>{visualComponents.hash}</div>
            <div className="visual-component visual-sign absolute-centered" style={{ opacity: 0 }}>{visualComponents.sign}</div>
        </div>
      </div>
      
      <div className="scrolling-text-overlay">
        
        <div className="section-trigger">
          <div className="floating-text-block">
            <p className="eyebrow">{docStep.label} / {docStep.kicker}</p>
            <h2>{docStep.title}</h2>
          </div>
          <div className="floating-text-block">
            <p>{docStep.plain}</p>
          </div>
          <div className="floating-text-block">
            <p className="scene-prompt">{docStep.scenePrompt}</p>
          </div>
        </div>

        <div className="section-trigger">
          <div className="floating-text-block">
            <p className="eyebrow">{hashStep.label} / {hashStep.kicker}</p>
            <h2>{hashStep.title}</h2>
          </div>
          <div className="floating-text-block">
            <p>{hashStep.plain}</p>
          </div>
          <div className="floating-text-block">
            <p className="scene-prompt">{hashStep.scenePrompt}</p>
          </div>
        </div>

        <div className="section-trigger">
          <div className="floating-text-block">
            <p className="eyebrow">{signStep.label} / {signStep.kicker}</p>
            <h2>{signStep.title}</h2>
          </div>
          <div className="floating-text-block">
            <p>{signStep.plain}</p>
          </div>
          <div className="floating-text-block">
            <p className="scene-prompt">{signStep.scenePrompt}</p>
          </div>
        </div>

      </div>
    </section>
  );
}
