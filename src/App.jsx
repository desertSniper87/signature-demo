import { startTransition, useEffect, useLayoutEffect, useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

import { DeepDive } from "./components/DeepDive";
import { EndToEndPlayground } from "./components/labs";
import { Scene } from "./components/scenes";
import { LANGUAGES, LANG_STORAGE_KEY, STEP_CONTENT, UI_COPY, getInitialLanguage } from "./data/content";
import { useScrollSync } from "./hooks/useScrollSync";

gsap.registerPlugin(ScrollTrigger);

function App() {
  const rootRef = useRef(null);
  const sceneRef = useRef(null);
  const stepRefs = useRef([]);
  const [activeStep, setActiveStep] = useState(0);
  const [lang, setLang] = useState(getInitialLanguage);
  const steps = STEP_CONTENT[lang];
  const copy = UI_COPY[lang];
  const prefersReducedMotionRef = useRef(false);

  useEffect(() => {
    const media = window.matchMedia("(prefers-reduced-motion: reduce)");
    const update = () => {
      prefersReducedMotionRef.current = media.matches;
    };

    update();
    media.addEventListener("change", update);
    return () => media.removeEventListener("change", update);
  }, []);

  useLayoutEffect(() => {
    const reduced = prefersReducedMotionRef.current;
    const ctx = gsap.context(() => {
      gsap.fromTo(
        ".hook-copy > *",
        { opacity: 0, y: reduced ? 0 : 48 },
        {
          opacity: 1,
          y: 0,
          duration: 1,
          stagger: 0.12,
          ease: "power3.out",
        },
      );

      gsap.utils.toArray(".story-step").forEach((step) => {
        gsap.fromTo(
          step,
          { opacity: 0, y: reduced ? 0 : 72 },
          {
            opacity: 1,
            y: 0,
            ease: "power3.out",
            duration: 0.8,
            scrollTrigger: {
              trigger: step,
              start: "top 82%",
              end: "top 20%",
              scrub: 1,
            },
          },
        );
      });

      gsap.fromTo(
        ".closing-card",
        { opacity: 0, y: reduced ? 0 : 40 },
        {
          opacity: 1,
          y: 0,
          duration: 0.8,
          ease: "power3.out",
          scrollTrigger: {
            trigger: ".closing-card",
            start: "top 80%",
          },
        },
      );
    }, rootRef);

    return () => ctx.revert();
  }, [lang]);

  useScrollSync(stepRefs, (index) => {
    startTransition(() => {
      setActiveStep(index);
    });
  });

  useEffect(() => {
    if (!sceneRef.current) {
      return;
    }

    const reduced = prefersReducedMotionRef.current;
    gsap.fromTo(
      sceneRef.current,
      { opacity: 0.45, y: reduced ? 0 : 18, scale: reduced ? 1 : 0.985 },
      { opacity: 1, y: 0, scale: 1, duration: 0.5, ease: "power2.out" },
    );
  }, [activeStep, lang]);

  useEffect(() => {
    window.localStorage.setItem(LANG_STORAGE_KEY, lang);
    document.documentElement.lang = lang;
  }, [lang]);

  return (
    <div className="app-shell" ref={rootRef}>
      <header className="hook-block">
        <div className="hook-sticky">
          <div className="hook-scene">
            <div className="hook-document">
              <span className="eyebrow">{copy.hookDoc}</span>
              <div className="pdf-lines" />
              <div className="pdf-lines short" />
              <div className="pdf-lines" />
              <div className="pdf-lines short" />
              <div className="hook-amounts">
                <span className="hook-amount hook-amount--original">10,000 BDT</span>
                <span className="hook-amount hook-amount--changed">100,000 BDT</span>
              </div>
            </div>
            <div className="hook-ghost hook-ghost--one" />
            <div className="hook-ghost hook-ghost--two" />
            <div className="hook-questions">
              {copy.hookQuestions.map((item) => (
                <span key={item}>{item}</span>
              ))}
            </div>
            <div className="hook-warning">{copy.hookWarning}</div>
            <div className="hook-beam" />
          </div>
        </div>

        <div className="hook-copy">
          <div className="lang-switcher" aria-label={copy.appLanguage} role="group">
            {LANGUAGES.map((option) => (
              <button
                key={option.code}
                type="button"
                className={lang === option.code ? "chip is-active" : "chip"}
                onClick={() => setLang(option.code)}
                aria-label={`${copy.appLanguage}: ${option.label}`}
                aria-pressed={lang === option.code}
              >
                {option.label}
              </button>
            ))}
          </div>

          <section className="hook-panel">
            <p className="eyebrow">{copy.hookEyebrow}</p>
            <h1>
              {copy.hookTitleTop}
              <br />
              {copy.hookTitleBottom}
            </h1>
            <p className="hero-text">{copy.hookBody}</p>
          </section>

          <section className="hook-panel">
            <p className="eyebrow">{copy.doubtEyebrow}</p>
            <h2>{copy.doubtTitle}</h2>
            <p className="hero-text">{copy.doubtBody}</p>
          </section>

          <section className="hook-panel">
            <p className="eyebrow">{copy.threeQuestionsEyebrow}</p>
            <ul className="hook-list">
              {copy.hookQuestions.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          </section>

          <section className="hook-panel">
            <p className="eyebrow">{copy.transformationEyebrow}</p>
            <h2>{copy.transformationTitle}</h2>
            <p className="hero-text">{copy.transformationBody}</p>
            <div className="hero-links">
              <a href="#story">{copy.startJourney}</a>
              <a href="#playground">{copy.skipPlayground}</a>
            </div>
          </section>
        </div>
      </header>

      <main className="story-shell" id="story">
        <aside className="scene-column">
          <div className="scene-sticky">
            <div className="scene-frame" ref={sceneRef}>
              <Scene step={steps[activeStep]} lang={lang} />
            </div>
            <div className="scene-meta">
              <p className="eyebrow">{copy.currentStage}</p>
              <h2>{steps[activeStep].stageTitle}</h2>
              <p className="scene-question">{steps[activeStep].question}</p>
              {steps[activeStep].scenePrompt ? (
                <p className="scene-prompt">{steps[activeStep].scenePrompt}</p>
              ) : null}
              <p>{steps[activeStep].intro}</p>
              <p className="scene-plain">{steps[activeStep].plain}</p>
              <div className="progress-list">
                {steps.map((step, index) => (
                  <button
                    key={step.id}
                    className={index === activeStep ? "progress-item is-active" : "progress-item"}
                    type="button"
                    onClick={() => {
                      stepRefs.current[index]?.scrollIntoView({
                        behavior: "smooth",
                        block: "center",
                      });
                    }}
                  >
                    <span>{step.label}</span>
                    <span>{step.kicker}</span>
                  </button>
                ))}
              </div>
            </div>
          </div>
        </aside>

        <section className="steps-column">
          {steps.map((step, index) => (
            <article
              key={step.id}
              className={
                index === activeStep
                  ? index % 2 === 1
                    ? "story-step story-step--alt is-active"
                    : "story-step is-active"
                  : index % 2 === 1
                    ? "story-step story-step--alt"
                    : "story-step"
              }
              data-index={index}
              ref={(node) => {
                stepRefs.current[index] = node;
              }}
            >
              <div className="step-header">
                <p className="eyebrow">
                  {step.label} / {step.kicker}
                </p>
                <p className="step-question">{step.question}</p>
                <h3>{step.title}</h3>
                {step.tldr ? <p className="step-tldr">{step.tldr}</p> : null}
              </div>
              <div className={index % 2 === 1 ? "step-layout step-layout--reverse" : "step-layout"}>
                <div className="step-copy">
                  <p className="step-intro">{step.intro}</p>
                  <ul className="step-summary">
                    {step.summary.map((item) => (
                      <li key={item}>{item}</li>
                    ))}
                  </ul>
                  {step.bridge ? (
                    <div className="step-bridge">
                      <span className="eyebrow">{copy.bridgeLabel}</span>
                      <p>{step.bridge}</p>
                    </div>
                  ) : null}
                </div>
                <div className="step-demo">
                  <p className="eyebrow step-demo-label">{copy.demoLabel}</p>
                  <DeepDive stepId={step.id} copy={copy} lang={lang} />
                </div>
              </div>
            </article>
          ))}
        </section>
      </main>

      <section className="playground-section" id="playground">
        <div className="section-heading">
          <p className="eyebrow">{copy.endToEndEyebrow}</p>
          <h2>{copy.endToEndTitle}</h2>
          <p>{copy.endToEndBody}</p>
        </div>
        <EndToEndPlayground copy={copy} />
      </section>

      <section className="closing-card">
        <p className="eyebrow">{copy.closingEyebrow}</p>
        <h2>{copy.closingTitle}</h2>
        <p>{copy.closingBody}</p>
        <div className="closing-links">
          <a href="https://cca.gov.bd" target="_blank" rel="noreferrer">
            {copy.bangladeshCca}
          </a>
          <a href="#story">{copy.backToJourney}</a>
        </div>
      </section>
    </div>
  );
}

export default App;
