import { useRef, useLayoutEffect } from "react";
import { gsap, ScrollTrigger } from "../../utils/gsap";

export function StickyTransformScene({ steps, copy, visualComponents }) {
  const containerRef = useRef(null);

  const docStep = steps[0];
  const hashStep = steps[1];
  const signStep = steps[2];

  useLayoutEffect(() => {
    const container = containerRef.current;
    if (!container) return undefined;

    const visualContainer = container.querySelector(".sticky-visual-container");
    const textBlocks = container.querySelectorAll(".floating-text-block");
    const visualDoc = container.querySelector(".visual-doc");
    const visualHash = container.querySelector(".visual-hash");
    const visualSign = container.querySelector(".visual-sign");
    const disposables = [];

    // Set initial state — only doc visible
    gsap.set(visualHash, { opacity: 0 });
    gsap.set(visualSign, { opacity: 0 });

    // Pin the visual container for the entire scroll duration of this section
    if (visualContainer) {
      disposables.push(
        ScrollTrigger.create({
          trigger: container,
          start: "top top",
          end: "bottom bottom",
          pin: visualContainer,
          pinSpacing: true,
        }),
      );
    }

    // Fade in each floating text block as it enters viewport
    textBlocks.forEach((block) => {
      gsap.set(block, { opacity: 0.15, y: 40 });
      disposables.push(
        gsap.to(block, {
          opacity: 1,
          y: 0,
          ease: "power2.out",
          scrollTrigger: {
            trigger: block,
            start: "top 78%",
            end: "top 42%",
            scrub: 1.2,
          },
        }),
      );
    });

    // Visual transformation timeline scrubbed against the full section scroll
    if (visualDoc && visualHash && visualSign) {
      // Doc → Hash transition happens during the hash section (33%-55% of total scroll)
      const hashTimeline = gsap.timeline({
        scrollTrigger: {
          trigger: container,
          start: "33% top",
          end: "55% top",
          scrub: true,
        },
      });
      hashTimeline
        .to(visualDoc, { opacity: 0, scale: 0.88, duration: 1, immediateRender: false })
        .fromTo(visualHash, { opacity: 0, scale: 1.08 }, { opacity: 1, scale: 1, duration: 1, immediateRender: false }, "<");

      // Hash → Sign transition happens during the sign section (60%-82% of total scroll)
      const signTimeline = gsap.timeline({
        scrollTrigger: {
          trigger: container,
          start: "62% top",
          end: "82% top",
          scrub: true,
        },
      });
      signTimeline
        .to(visualHash, { opacity: 0, duration: 1, immediateRender: false })
        .fromTo(visualSign, { opacity: 0, y: 40 }, { opacity: 1, y: 0, duration: 1, immediateRender: false }, "<");

      disposables.push(hashTimeline, signTimeline);
    }

    return () => disposables.forEach((item) => item?.kill?.());
  }, []);

  return (
    <section className="sticky-scene-section" ref={containerRef}>
      {/* Visual panel — gets pinned by GSAP */}
      <div className="sticky-visual-container">
        <div className="visual-anchor">
          <div className="visual-component visual-doc absolute-centered">
            {visualComponents.doc}
          </div>
          <div className="visual-component visual-hash absolute-centered">
            {visualComponents.hash}
          </div>
          <div className="visual-component visual-sign absolute-centered">
            {visualComponents.sign}
          </div>
        </div>
      </div>

      {/* Text overlay — flows naturally in document flow alongside the pinned visual */}
      <div className="scrolling-text-overlay" aria-hidden="false">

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
