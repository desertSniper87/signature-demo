import { useState, useEffect } from "react";
import { DeepDive } from "./components/DeepDive";
import { EndToEndPlayground } from "./components/labs";
import {
  HeroScene,
  SplitScene,
  StickyTransformScene,
  ComparisonScene,
  HierarchyScene,
  PanelScene,
} from "./components/layout";

import {
  IdentityScene,
  DocumentScene,
  HashingScene,
  SigningScene,
  PackagingScene,
  VerificationScene,
  TrustScene,
} from "./components/scenes";

import { LANGUAGES, LANG_STORAGE_KEY, STEP_CONTENT, UI_COPY, getInitialLanguage } from "./data/content";

function App() {
  const [lang, setLang] = useState(getInitialLanguage);
  
  // Data for steps
  const steps = STEP_CONTENT[lang];
  const copy = UI_COPY[lang];

  useEffect(() => {
    window.localStorage.setItem(LANG_STORAGE_KEY, lang);
    document.documentElement.lang = lang;
  }, [lang]);

  return (
    <div className="app-shell cinematic-body" id="story">
      {/* Language Switcher fixed at top right if needed, or inside Hero */}
      <div className="fixed top-4 right-4 z-50 lang-switcher">
          {LANGUAGES.map((option) => (
            <button
              key={option.code}
              type="button"
              className={lang === option.code ? "chip is-active" : "chip"}
              onClick={() => setLang(option.code)}
            >
              {option.label}
            </button>
          ))}
      </div>

      {/* 1. HERO (Hook) */}
      <HeroScene copy={copy} />

      {/* 2. SPLIT - Identity (Step 0) */}
      <SplitScene 
        step={steps[0]} 
        visualContainer={<IdentityScene lang={lang} />} 
      />

      {/* 3. STICKY TRANSFORM - Document -> Hashing -> Signing (Steps 1, 2, 3) 
          Wait, I built StickyTransformScene to take 2 steps originally, let's pass all 3!
      */}
      <StickyTransformScene 
        steps={[steps[1], steps[2], steps[3]]} 
        copy={copy} 
        visualComponents={{
            doc: <DocumentScene lang={lang} />,
            hash: <HashingScene lang={lang} />,
            sign: <SigningScene lang={lang} />
        }}
      />

      {/* 4. SPLIT - Packaging (Step 4) */}
      <SplitScene 
        step={steps[4]} 
        visualContainer={<PackagingScene lang={lang} />} 
      />

      {/* 5. COMPARISON - Verification (Step 5) 
          Wait, the VerificationScene already has the UI for valid vs invalid? 
          Let's pass the whole VerificationScene to the visual container. 
          The VerificationScene handles its own internal layout.
          If I built ComparisonScene strictly for two sided, maybe I can just use SplitScene or just pass VerificationScene.
          Let's use SplitScene for now to wrap Verification if the inner component is complex, 
          or pass the whole VerificationScene to Comparison.
      */}
      <SplitScene 
        step={steps[5]} 
        visualContainer={<VerificationScene lang={lang} />} 
      />

      {/* 6. HIERARCHY - Trust (Step 6) */}
      <HierarchyScene 
        step={steps[6]} 
        nodes={<TrustScene lang={lang} />} 
      />

      {/* 7. INTERACTIVE PANEL - Use Cases / Deep Dive (Step 7) */}
      <PanelScene step={steps[7]} copy={copy}>
        <div style={{ marginBottom: "2rem" }}>
           <DeepDive stepId={steps[7].id} copy={copy} lang={lang} />
        </div>
        <EndToEndPlayground copy={copy} />
      </PanelScene>

    </div>
  );
}

export default App;
