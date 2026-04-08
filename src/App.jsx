import { useEffect, useLayoutEffect, useRef, useState, startTransition } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

const INITIAL_HASH_TEXT = "Loan Agreement\nBorrower: Rahim Uddin\nAmount: 500000 BDT";
const INITIAL_HASH_CHANGED_TEXT = "Loan Agreement\nBorrower: Rahim Uddin\nAmount: 900000 BDT";
const VERIFY_SOURCE_TEXT = "Board Resolution\nApproved by: Ayesha Khan\nDate: 08 Apr 2026";
const LANG_STORAGE_KEY = "signature-demo-lang";
const LANGUAGES = [
  { code: "en", label: "English" },
  { code: "bn", label: "বাংলা" },
];
const IDENTITY_PROFILES = [
  {
    name: "Rahim Uddin",
    issuer: "Bangladesh Certifying Authority",
    subject: "CN=Rahim Uddin, C=BD",
    validFrom: "08 Apr 2026",
    validTo: "08 Apr 2027",
    publicKey: "RSA 2048 / 03:A7:91:4C:8E",
  },
  {
    name: "Ayesha Khan",
    issuer: "National Trust CA",
    subject: "CN=Ayesha Khan, C=BD",
    validFrom: "08 Apr 2026",
    validTo: "08 Apr 2027",
    publicKey: "RSA 2048 / 0F:62:AB:77:91",
  },
  {
    name: "Nusrat Jahan",
    issuer: "Government Root Trust",
    subject: "CN=Nusrat Jahan, C=BD",
    validFrom: "08 Apr 2026",
    validTo: "08 Apr 2027",
    publicKey: "RSA 2048 / 71:2C:EE:04:5A",
  },
];

const STEP_CONTENT = {
  en: [
  {
    id: "identity",
    label: "01",
    kicker: "Identity",
    question: "Who signed this?",
    title: "Before you trust a signature, you must trust who it belongs to.",
    plain: "Trust begins with identity, not the document.",
    intro:
      "Someone appears, doubt follows, identity is verified, a certificate is issued, and a key pair is created. Only then do we know who can sign.",
    stageTitle: "Identity to Key Pair",
    summary: [
      "A signature means nothing if you cannot trust who owns it.",
      "Real-world identity must be verified and bound to a certificate by a trusted authority.",
      "The certificate carries the public key. The signer keeps the private key.",
    ],
  },
  {
    id: "document",
    label: "02",
    kicker: "Document",
    question: "কী জিনিসটাকে trust করতে হবে?",
    title: "নথি এখনো plain. কিন্তু এটি trust চায়।",
    plain: "A document can exist before it becomes trustworthy.",
    intro:
      "PDF, contract, consent form, loan approval, procurement note. Document exists. But authenticity এখনও প্রমাণিত হয়নি।",
    stageTitle: "A document appears",
    summary: [
      "A document can move fast and still remain untrusted.",
      "Signature turns content into a claim backed by identity.",
    ],
  },
  {
    id: "hashing",
    label: "03",
    kicker: "Hashing",
    question: "Has this document been changed?",
    title: "We do not trust the appearance of a document. We trust its fingerprint.",
    plain: "A tiny change creates a completely different fingerprint.",
    intro:
      "The document is reduced to a mathematical fingerprint. Change one character, one amount, or one date, and the fingerprint changes completely.",
    stageTitle: "Integrity through hashing",
    summary: [
      "Hash is the fingerprint of the document.",
      "Even a tiny edit produces a dramatically different result.",
      "This fixed-length fingerprint is what gets signed next.",
    ],
  },
  {
    id: "signing",
    label: "04",
    kicker: "Signing",
    question: "Who approved this document?",
    title: "A verified identity approves the document by signing its fingerprint.",
    plain: "The document fingerprint is locked using the signer's private key.",
    intro:
      "Identity and hash finally meet here. The certificate identifies the signer, the private key performs the signing, and the result attaches back to the document as proof.",
    stageTitle: "Identity meets hash",
    summary: [
      "Only the private-key holder can create the signature.",
      "The signature binds signer identity and document integrity together.",
      "Without the right private key, the signature cannot be forged in practice.",
    ],
  },
  {
    id: "packaging",
    label: "05",
    kicker: "Packaging",
    question: "Verifier কীভাবে context পায়?",
    title: "Document, signature, certificate. সবকিছু verify করার মতো করে bundled হয়।",
    plain: "Verification works better when proof travels with the file.",
    intro:
      "CMS / PKCS#7 style packaging keeps the signature portable. Verifier শুধু file না, trust context-ও পেয়ে যায়।",
    stageTitle: "Everything gets bundled",
    summary: [
      "Verification data travels with the document.",
      "Portable trust matters when files leave your own system.",
    ],
  },
  {
    id: "verification",
    label: "06",
    kicker: "Verification",
    question: "Can I trust this signature?",
    title: "Anyone can independently verify the signature using the public key.",
    plain: "Verification checks both signer identity and document integrity.",
    intro:
      "A receiver gets the signed document, recomputes the fingerprint, uses the public key from the certificate, and checks whether everything still matches.",
    stageTitle: "Verify independently",
    summary: [
      "Anyone can verify. Only one person needed to sign.",
      "Matching hashes mean the document is intact and the signature is cryptographically valid.",
      "Any document change or wrong key causes verification to fail.",
    ],
  },
  {
    id: "trust",
    label: "07",
    kicker: "Trust Chain",
    question: "Why should I trust this certificate?",
    title: "A signature is only as trustworthy as the authority behind it.",
    plain: "Trust is not in the signature alone. It comes from a chain of trusted authorities.",
    intro:
      "A valid signature can still come from an unknown issuer. Real trust appears only when the certificate chain reaches a trusted root and the certificate status is still good.",
    stageTitle: "Trust chain",
    summary: [
      "Certificate Authorities issue certificates and create the hierarchy of trust.",
      "Your system trusts roots, then validates each link upward through the chain.",
      "OCSP or CRL checks confirm whether the certificate is still valid right now.",
    ],
  },
  {
    id: "use-cases",
    label: "08",
    kicker: "Use Cases",
    question: "এতে আসলে কার লাভ হয়?",
    title: "শেষে crypto নয়, workflow-টাই জেতে।",
    plain: "The business win is less friction with better proof.",
    intro:
      "Bank forms, eKYC, contracts, procurement, government approvals. Digital signature succeeds when it removes friction without weakening proof.",
    stageTitle: "Real world",
    summary: [
      "Less courier. Less ambiguity. Better accountability.",
      "Trust becomes operational, not ceremonial.",
    ],
  },
  ],
  bn: [
    {
      id: "identity",
      label: "01",
      kicker: "পরিচয়",
      question: "কে এটি স্বাক্ষর করেছে?",
      title: "একটি signature-কে trust করার আগে জানতে হবে, এটি কার।",
      plain: "Trust শুরু হয় identity থেকে, document থেকে নয়।",
      intro:
        "প্রথমে একজন মানুষ দেখা দেয়, তারপর সন্দেহ আসে, identity verify হয়, certificate ইস্যু হয়, তারপর key pair তৈরি হয়। তখনই বোঝা যায় কে sign করতে পারে।",
      stageTitle: "Identity থেকে Key Pair",
      summary: [
        "Signature-এর মালিক কে, তা জানা না থাকলে signature-এর অর্থ নেই।",
        "বাস্তব জগতের identity trusted authority-এর মাধ্যমে certificate-এ bind হতে হয়।",
        "Certificate public key বহন করে। Private key থাকে owner-এর কাছে।",
      ],
    },
    {
      id: "document",
      label: "02",
      kicker: "ডকুমেন্ট",
      question: "কোন জিনিসটাকে trust করতে হবে?",
      title: "একটি document দেখতে ঠিকঠাক হতে পারে, তবু trusted নাও হতে পারে।",
      plain: "Trustworthy হওয়ার আগেই একটি document থাকতে পারে।",
      intro:
        "PDF, contract, consent form, loan approval, procurement note. Document আছে, কিন্তু authenticity এখনো প্রমাণিত নয়।",
      stageTitle: "ডকুমেন্টের উপস্থিতি",
      summary: [
        "Document দ্রুত ছড়াতে পারে, তবু untrusted থাকতে পারে।",
        "Signature content-কে identity-backed claim-এ পরিণত করে।",
      ],
    },
    {
      id: "hashing",
      label: "03",
      kicker: "হ্যাশিং",
      question: "ডকুমেন্টটি কি বদলে গেছে?",
      title: "আমরা document-এর চেহারা নয়, তার fingerprint-কে trust করি।",
      plain: "একটি ছোট পরিবর্তনও পুরো fingerprint বদলে দেয়।",
      intro:
        "Document-কে একটি mathematical fingerprint-এ নামিয়ে আনা হয়। একটি character, amount, বা date বদলালেই fingerprint সম্পূর্ণ বদলে যায়।",
      stageTitle: "Hash দিয়ে integrity",
      summary: [
        "Hash হলো document-এর fingerprint।",
        "ছোট edit-ও একেবারে ভিন্ন result দেয়।",
        "এই fixed-length fingerprint-ই পরের ধাপে sign করা হয়।",
      ],
    },
    {
      id: "signing",
      label: "04",
      kicker: "স্বাক্ষর",
      question: "কে এই document approve করেছে?",
      title: "Verified identity document fingerprint-এ sign করে approval দেয়।",
      plain: "Document fingerprint signer-এর private key দিয়ে lock করা হয়।",
      intro:
        "এখানেই identity আর hash একসাথে আসে। Certificate signer-কে চিহ্নিত করে, private key signing করে, আর result document-এর সাথে proof হিসেবে যুক্ত হয়।",
      stageTitle: "Identity ও hash-এর মিলন",
      summary: [
        "শুধু private-key holder-ই signature তৈরি করতে পারে।",
        "Signature signer identity আর document integrity-কে একসাথে bind করে।",
        "সঠিক private key ছাড়া এটি বাস্তবে forge করা যায় না।",
      ],
    },
    {
      id: "packaging",
      label: "05",
      kicker: "প্যাকেজিং",
      question: "Verifier context কীভাবে পায়?",
      title: "Document, signature, certificate একসাথে bundled হয়ে যায়।",
      plain: "Proof document-এর সাথে ভ্রমণ করলে verification সহজ হয়।",
      intro:
        "CMS / PKCS#7 style packaging signature-কে portable করে। Verifier শুধু file না, trust context-ও পায়।",
      stageTitle: "সবকিছু একসাথে",
      summary: [
        "Verification-এর data document-এর সাথে travel করে।",
        "File system ছাড়িয়ে গেলেও portable trust জরুরি।",
      ],
    },
    {
      id: "verification",
      label: "06",
      kicker: "যাচাই",
      question: "আমি কি এই signature-কে trust করতে পারি?",
      title: "যে কেউ public key ব্যবহার করে independently verification করতে পারে।",
      plain: "Verification identity এবং integrity দুটোকেই পরীক্ষা করে।",
      intro:
        "একজন receiver signed document পায়, fingerprint আবার তৈরি করে, certificate-এর public key ব্যবহার করে দেখে সবকিছু মিলছে কি না।",
      stageTitle: "স্বাধীন যাচাই",
      summary: [
        "যে কেউ verify করতে পারে। Sign করতে লাগে শুধু একজনকে।",
        "Hash মিললে document intact এবং signature cryptographically valid।",
        "Document change বা wrong key verification fail করায়।",
      ],
    },
    {
      id: "trust",
      label: "07",
      kicker: "Trust Chain",
      question: "এই certificate-কে trust করব কেন?",
      title: "একটি signature যতটা trustworthy, তার পেছনের authority-ও ততটাই গুরুত্বপূর্ণ।",
      plain: "Trust শুধু signature-এ নয়। এটি trusted authority-র chain থেকে আসে।",
      intro:
        "Valid signature unknown issuer থেকেও আসতে পারে। Real trust তখনই আসে, যখন certificate chain trusted root-এ পৌঁছে এবং status এখনো good থাকে।",
      stageTitle: "Trust chain",
      summary: [
        "Certificate Authority-রা certificate issue করে এবং trust hierarchy তৈরি করে।",
        "আপনার system root-কে trust করে, তারপর chain-এর প্রতিটি link validate করে।",
        "OCSP বা CRL দেখে certificate এখনো valid আছে কি না।",
      ],
    },
    {
      id: "use-cases",
      label: "08",
      kicker: "ব্যবহারক্ষেত্র",
      question: "এতে লাভটা কোথায়?",
      title: "শেষে crypto নয়, জেতে workflow।",
      plain: "কম friction আর ভালো proof-ই business win।",
      intro:
        "Bank forms, eKYC, contracts, procurement, government approvals. Digital signature সফল হয় যখন এটি friction কমায় কিন্তু proof দুর্বল করে না।",
      stageTitle: "বাস্তব ব্যবহার",
      summary: [
        "কম courier। কম ambiguity। ভালো accountability।",
        "Trust তখন operational হয়, ceremonial নয়।",
      ],
    },
  ],
};

const UI_COPY = {
  en: {
    appLanguage: "Application language",
    hookDoc: "Document",
    hookEyebrow: "Step 0 / Hook",
    hookQuestions: ["Who signed this?", "Was it changed?", "Can I trust the signer?"],
    hookTitleTop: "A document can look complete.",
    hookTitleBottom: "But can you trust it?",
    hookBody:
      "Anyone can create a file. Trust is harder. Appearance alone cannot prove who signed it, whether it changed, or whether the signer should be believed.",
    doubtEyebrow: "Doubt",
    doubtTitle: "The same file can have multiple versions.",
    doubtBody:
      "The sender name can change, content can be edited, and a signature line can be faked. A normal digital document is fragile until trust is built.",
    threeQuestionsEyebrow: "Three Questions",
    transformationEyebrow: "Transformation",
    transformationTitle: "Trust does not come from appearance. It is built.",
    transformationBody:
      "Scroll to see how a plain document moves through identity, hashing, signing, verification, and trust.",
    startJourney: "Start the journey",
    skipPlayground: "Skip to playground",
    currentStage: "Current Stage",
    endToEndEyebrow: "End-to-End Playground",
    endToEndTitle: "Try it yourself: hash → sign → verify → status check",
    endToEndBody:
      "This is not a production signer. It is a browser-based educational simulator designed to make the concept flow obvious.",
    closingEyebrow: "Why This Matters",
    closingTitle: "Digital signature is not just a crypto feature. It is trust infrastructure.",
    closingBody:
      "When identity, signature, certificate, chain, and revocation work together, the document becomes more than signed. It becomes defensible.",
    bangladeshCca: "Bangladesh CCA",
    backToJourney: "Back to journey",
    documentDiveSummary: "Why a plain document is not enough",
    packagingDiveSummary: "Inspect CMS / PKCS#7 bundle",
    useCaseDiveSummary: "Map the real workflow",
    documentDiveLines: [
      "Document: Board Approval.pdf",
      "Status: content exists",
      "Status: authenticity not proven",
    ],
    documentDiveBody:
      "A document can be readable, shareable, and even approved in conversation, while still lacking cryptographic proof of origin and integrity.",
    packagingItems: ["Document bytes", "Signature value", "Signer certificate", "Chain / metadata"],
    packagingBody:
      "Packaging means the verifier does not need to guess which certificate or metadata belongs with the signature. Trust material travels with the file.",
    useCaseRail: ["Banking forms", "eKYC consent", "Contracts", "Government approvals", "ADSS / CSC / HSM flows"],
    useCaseChain: ["User / Portal", "CSC / ADSS", "HSM Signer", "OCSP / Verifier"],
    useCaseBody:
      "In real deployments, the crypto matters because it removes business ambiguity. Less courier, less paper routing, better proof, cleaner audit.",
    endToEndButtons: {
      sign: "Generate signature",
      verify: "Verify signature",
    },
    endToEndOutput: {
      hash: "Hash",
      signature: "Signature",
      noSignature: "No signature yet",
      pending: "Verification pending",
      valid: "Signature valid",
      invalid: "Signature invalid",
    },
  },
  bn: {
    appLanguage: "অ্যাপের ভাষা",
    hookDoc: "ডকুমেন্ট",
    hookEyebrow: "ধাপ ০ / প্রশ্ন",
    hookQuestions: ["কে এটি sign করেছে?", "এটি কি বদলেছে?", "signer-কে কি trust করা যায়?"],
    hookTitleTop: "একটি document দেখতে সম্পূর্ণ লাগতে পারে।",
    hookTitleBottom: "কিন্তু আপনি কি এটিকে trust করতে পারবেন?",
    hookBody:
      "ফাইল যে কেউ বানাতে পারে। Trust বানানো কঠিন। শুধু চেহারা দেখে বোঝা যায় না কে sign করেছে, document বদলেছে কি না, বা signer-কে বিশ্বাস করা উচিত কি না।",
    doubtEyebrow: "সন্দেহ",
    doubtTitle: "একই file-এর একাধিক রূপ থাকতে পারে।",
    doubtBody:
      "Sender name বদলাতে পারে, content edit হতে পারে, signature line fake হতে পারে। Trust তৈরি হওয়ার আগে একটি সাধারণ digital document ভঙ্গুর।",
    threeQuestionsEyebrow: "তিনটি প্রশ্ন",
    transformationEyebrow: "রূপান্তর",
    transformationTitle: "Trust চেহারা থেকে আসে না। এটি তৈরি হয়।",
    transformationBody:
      "Scroll করে দেখুন কীভাবে একটি plain document identity, hashing, signing, verification, আর trust-এর মধ্য দিয়ে এগোয়।",
    startJourney: "যাত্রা শুরু করুন",
    skipPlayground: "সরাসরি playground-এ যান",
    currentStage: "বর্তমান ধাপ",
    endToEndEyebrow: "সম্পূর্ণ Playground",
    endToEndTitle: "নিজে করে দেখুন: hash → sign → verify → status check",
    endToEndBody:
      "এটি production signer নয়। এটি browser-based educational simulator, যাতে পুরো concept flow সহজে বোঝা যায়।",
    closingEyebrow: "এটি কেন গুরুত্বপূর্ণ",
    closingTitle: "Digital signature শুধু crypto feature নয়। এটি trust infrastructure।",
    closingBody:
      "যখন identity, signature, certificate, chain, আর revocation একসাথে কাজ করে, তখন document শুধু signed হয় না। এটি defensible হয়ে ওঠে।",
    bangladeshCca: "বাংলাদেশ CCA",
    backToJourney: "আবার যাত্রায় ফিরুন",
    documentDiveSummary: "কেন plain document যথেষ্ট নয়",
    packagingDiveSummary: "CMS / PKCS#7 bundle দেখুন",
    useCaseDiveSummary: "বাস্তব workflow map",
    documentDiveLines: [
      "Document: Board Approval.pdf",
      "Status: content exists",
      "Status: authenticity not proven",
    ],
    documentDiveBody:
      "একটি document readable, shareable, এমনকি কথায় approved হলেও cryptographic proof of origin আর integrity ছাড়া untrusted থাকতে পারে।",
    packagingItems: ["Document bytes", "Signature value", "Signer certificate", "Chain / metadata"],
    packagingBody:
      "Packaging-এর ফলে verifier-কে guess করতে হয় না কোন certificate বা metadata এই signature-এর সাথে সম্পর্কিত। Trust material file-এর সাথে ভ্রমণ করে।",
    useCaseRail: ["Banking forms", "eKYC consent", "Contracts", "Government approvals", "ADSS / CSC / HSM flows"],
    useCaseChain: ["User / Portal", "CSC / ADSS", "HSM Signer", "OCSP / Verifier"],
    useCaseBody:
      "বাস্তব deployment-এ crypto গুরুত্বপূর্ণ কারণ এটি business ambiguity কমায়। কম courier, কম paper routing, ভালো proof, cleaner audit.",
    endToEndButtons: {
      sign: "Signature তৈরি করুন",
      verify: "Signature যাচাই করুন",
    },
    endToEndOutput: {
      hash: "হ্যাশ",
      signature: "Signature",
      noSignature: "এখনো signature নেই",
      pending: "Verification বাকি",
      valid: "Signature valid",
      invalid: "Signature invalid",
    },
  },
};

function getInitialLanguage() {
  if (typeof window === "undefined") {
    return "en";
  }

  const stored = window.localStorage.getItem(LANG_STORAGE_KEY);
  if (stored === "en" || stored === "bn") {
    return stored;
  }

  return window.navigator.language?.toLowerCase().startsWith("bn") ? "bn" : "en";
}

function App() {
  const rootRef = useRef(null);
  const sceneRef = useRef(null);
  const stepRefs = useRef([]);
  const [activeStep, setActiveStep] = useState(0);
  const [lang, setLang] = useState(getInitialLanguage);
  const steps = STEP_CONTENT[lang];
  const copy = UI_COPY[lang];

  useLayoutEffect(() => {
    const ctx = gsap.context(() => {
      gsap.fromTo(
        ".hero-copy > *",
        { opacity: 0, y: 48 },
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
          { opacity: 0, y: 72 },
          {
            opacity: 1,
            y: 0,
            ease: "power3.out",
            duration: 0.8,
            scrollTrigger: {
              trigger: step,
              start: "top 82%",
            },
          },
        );
      });

      gsap.fromTo(
        ".closing-card",
        { opacity: 0, y: 40 },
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
  }, []);

  useEffect(() => {
    const nodes = stepRefs.current.filter(Boolean);
    if (!nodes.length) {
      return undefined;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio)[0];

        if (!visible) {
          return;
        }

        const index = Number(visible.target.dataset.index);
        startTransition(() => {
          setActiveStep(index);
        });
      },
      {
        threshold: [0.35, 0.55, 0.75],
        rootMargin: "-12% 0px -24% 0px",
      },
    );

    nodes.forEach((node) => observer.observe(node));
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (!sceneRef.current) {
      return;
    }

    gsap.fromTo(
      sceneRef.current,
      { opacity: 0.45, y: 18, scale: 0.985 },
      { opacity: 1, y: 0, scale: 1, duration: 0.5, ease: "power2.out" },
    );
  }, [activeStep]);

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
            </div>
            <div className="hook-ghost hook-ghost--one" />
            <div className="hook-ghost hook-ghost--two" />
            <div className="hook-questions">
              {copy.hookQuestions.map((item) => (
                <span key={item}>{item}</span>
              ))}
            </div>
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
              className={index === activeStep ? "story-step is-active" : "story-step"}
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
              </div>
              <p className="step-intro">{step.intro}</p>
              <ul className="step-summary">
                {step.summary.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
              <DeepDive stepId={step.id} copy={copy} lang={lang} />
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

function DeepDive({ stepId, copy, lang }) {
  if (stepId === "identity") {
    return <IdentityLab lang={lang} />;
  }

  if (stepId === "document") {
    return (
      <details className="deep-dive">
        <summary>{copy.documentDiveSummary}</summary>
        <div className="deep-dive-body">
          <div className="document-card">
            <span className="doc-line">{copy.documentDiveLines[0]}</span>
            <span className="doc-line">{copy.documentDiveLines[1]}</span>
            <span className="doc-line doc-line--warn">{copy.documentDiveLines[2]}</span>
          </div>
          <p>{copy.documentDiveBody}</p>
        </div>
      </details>
    );
  }

  if (stepId === "hashing") {
    return <HashLab lang={lang} />;
  }

  if (stepId === "signing") {
    return <SigningLab lang={lang} />;
  }

  if (stepId === "packaging") {
    return (
      <details className="deep-dive">
        <summary>{copy.packagingDiveSummary}</summary>
        <div className="deep-dive-body">
          <div className="package-stack">
            {copy.packagingItems.map((item) => (
              <div key={item}>{item}</div>
            ))}
          </div>
          <p>{copy.packagingBody}</p>
        </div>
      </details>
    );
  }

  if (stepId === "verification") {
    return <VerificationLab lang={lang} />;
  }

  if (stepId === "trust") {
    return <TrustLab lang={lang} />;
  }

  return (
    <details className="deep-dive">
      <summary>{copy.useCaseDiveSummary}</summary>
      <div className="deep-dive-body">
        <div className="use-case-rail">
          {copy.useCaseRail.map((item) => (
            <span key={item}>{item}</span>
          ))}
        </div>
        <div className="chain-rail">
          {copy.useCaseChain.map((item) => (
            <span key={item}>{item}</span>
          ))}
        </div>
        <p>{copy.useCaseBody}</p>
      </div>
    </details>
  );
}

function Scene({ step, lang }) {
  return (
    <div className={`scene scene--${step.id}`}>
      {step.id === "identity" && <IdentityScene lang={lang} />}
      {step.id === "document" && <DocumentScene lang={lang} />}
      {step.id === "hashing" && <HashingScene lang={lang} />}
      {step.id === "signing" && <SigningScene lang={lang} />}
      {step.id === "packaging" && <PackagingScene lang={lang} />}
      {step.id === "verification" && <VerificationScene lang={lang} />}
      {step.id === "trust" && <TrustScene lang={lang} />}
      {step.id === "use-cases" && <UseCasesScene lang={lang} />}
    </div>
  );
}

function IdentityScene({ lang }) {
  const isBn = lang === "bn";

  return (
    <div className="scene-stack">
      <div className="scene-stage-labels scene-stage-labels--identity">
        <span>{isBn ? "Signer" : "Signer"}</span>
        <span>{isBn ? "সন্দেহ" : "Doubt"}</span>
        <span>{isBn ? "যাচাই" : "Verification"}</span>
        <span>{isBn ? "Certificate" : "Certificate"}</span>
        <span>{isBn ? "Keys" : "Keys"}</span>
      </div>
      <div className="identity-journey">
        <div className="identity-panel identity-panel--person">
          <div className="avatar-node">
            <div className="avatar-head" />
            <div className="avatar-body" />
          </div>
          <strong>{isBn ? "প্রতিটি signature কারও না কারও থেকে আসে।" : "Every signature comes from someone."}</strong>
        </div>

        <div className="identity-panel identity-panel--doubt">
          <div className="clone-stack">
            <div className="clone clone--one" />
            <div className="clone clone--two" />
            <div className="clone clone--three" />
          </div>
          <strong>{isBn ? "কিন্তু আপনি কীভাবে জানবেন তিনি আসলে কে?" : "But how do you know who they really are?"}</strong>
        </div>

        <div className="identity-panel identity-panel--verification">
          <div className="verification-gate">
            <span>{isBn ? "ID card" : "ID card"}</span>
            <span>{isBn ? "Face match" : "Face match"}</span>
            <span>{isBn ? "Approval" : "Approval"}</span>
          </div>
          <strong>{isBn ? "Identity অবশ্যই verify হতে হবে।" : "Identity must be verified."}</strong>
          <span>{isBn ? "বাস্তব identity থেকে digitally confirmed অবস্থা" : "Real-world identity to digitally confirmed"}</span>
        </div>

        <div className="identity-panel identity-panel--certificate">
          <span className="eyebrow">{isBn ? "X.509 Certificate" : "X.509 Certificate"}</span>
          <strong>CN=Rahim Uddin</strong>
          <span>{isBn ? "Issuer: Bangladesh Certifying Authority" : "Issuer: Bangladesh Certifying Authority"}</span>
          <span>{isBn ? "Valid: 08 Apr 2026 to 08 Apr 2027" : "Valid: 08 Apr 2026 to 08 Apr 2027"}</span>
        </div>

        <div className="identity-panel identity-panel--keys">
          <div className="key-split">
            <div className="key-chip key-chip--private">
              <span>{isBn ? "Private key" : "Private key"}</span>
              <strong>{isBn ? "গোপন রাখা হয়" : "Kept secret"}</strong>
            </div>
            <div className="key-chip key-chip--public">
              <span>{isBn ? "Public key" : "Public key"}</span>
              <strong>{isBn ? "সবার সাথে ভাগ করা যায়" : "Shared widely"}</strong>
            </div>
          </div>
          <strong>{isBn ? "একটি key pair তৈরি হয়।" : "A key pair is created."}</strong>
        </div>
      </div>
      <div className="identity-bridge">
        <div className="identity-bridge__document">
          <span className="eyebrow">{isBn ? "Ready" : "Ready"}</span>
          <strong>{isBn ? "এখন আমরা জানি কে sign করতে পারে।" : "Now we know who can sign."}</strong>
        </div>
        <div className="scene-arrow">→</div>
        <div className="pdf-sheet pdf-sheet--identity">
          <div className="pdf-lines" />
          <div className="pdf-lines short" />
          <div className="pdf-lines" />
        </div>
      </div>
    </div>
  );
}

function IdentityLab({ lang }) {
  const isBn = lang === "bn";
  const [profileIndex, setProfileIndex] = useState(0);

  const profile = IDENTITY_PROFILES[profileIndex];

  const handleGenerate = () => {
    setProfileIndex((current) => (current + 1) % IDENTITY_PROFILES.length);
  };

  return (
    <details className="deep-dive" open>
      <summary>{isBn ? "আরও জানুন: identity থেকে certificate" : "Learn more: identity to certificate"}</summary>
      <div className="deep-dive-body">
        <p>{isBn ? "Bangladesh PKI-style flow-এ trust শুরু হয় যখন বাস্তব মানুষ বা organization-কে NID, eKYC, face match, বা formal approval-এর মাধ্যমে verify করে trusted authority certificate-এ bind করে।" : "In Bangladesh PKI-style flows, trust starts when a real person or organization is verified through NID, eKYC, face match, or formal approval, then bound to a certificate by a trusted authority."}</p>
        <div className="info-grid">
          <div>
            <strong>{isBn ? "Identity Inputs" : "Identity Inputs"}</strong>
            <span>{isBn ? "NID, eKYC, organizational proof, approval checks" : "NID, eKYC, organizational proof, approval checks"}</span>
          </div>
          <div>
            <strong>{isBn ? "CA Role" : "CA Role"}</strong>
            <span>{isBn ? "Certificate authority verified identity-কে public key-এর সাথে bind করে" : "The certificate authority binds verified identity to a public key"}</span>
          </div>
          <div>
            <strong>{isBn ? "Trust Anchor" : "Trust Anchor"}</strong>
            <span>{isBn ? "Verifier issuing chain-কে trust করে কারণ এটি একটি পরিচিত root-এ গিয়ে পৌঁছায়" : "Verifiers trust the issuing chain because it leads to a known root"}</span>
          </div>
        </div>
        <div className="identity-lab">
          <div className="certificate-table">
            <div>
              <strong>{isBn ? "Subject" : "Subject"}</strong>
              <span>{profile.subject}</span>
            </div>
            <div>
              <strong>{isBn ? "Issuer" : "Issuer"}</strong>
              <span>{profile.issuer}</span>
            </div>
            <div>
              <strong>{isBn ? "Valid From" : "Valid From"}</strong>
              <span>{profile.validFrom}</span>
            </div>
            <div>
              <strong>{isBn ? "Valid To" : "Valid To"}</strong>
              <span>{profile.validTo}</span>
            </div>
            <div>
              <strong>{isBn ? "Public Key" : "Public Key"}</strong>
              <span>{profile.publicKey}</span>
            </div>
          </div>
          <div className="identity-mini-demo">
            <span className="output-label">{isBn ? "Generate identity" : "Generate identity"}</span>
            <strong>{profile.name}</strong>
            <p>{isBn ? "একটি fake user verify হয়ে identity, certificate, আর key pair-এ পরিণত হয়।" : "Fake user becomes verified identity, certificate, and key pair."}</p>
            <button className="action-button" type="button" onClick={handleGenerate}>
              {isBn ? "Identity তৈরি করুন" : "Generate identity"}
            </button>
          </div>
        </div>
        <p className="identity-transition">{isBn ? "এখন আমরা জানি কে sign করতে পারে। কিন্তু document নিজেই বদলায়নি, তা কীভাবে নিশ্চিত হব?" : "We now know who can sign. But how do we ensure the document itself has not changed?"}</p>
        <a className="deep-link" href="https://cca.gov.bd" target="_blank" rel="noreferrer">
          {isBn ? "Official Bangladesh CCA →" : "Official Bangladesh CCA →"}
        </a>
      </div>
    </details>
  );
}

function DocumentScene({ lang }) {
  const isBn = lang === "bn";
  return (
    <div className="scene-stack">
      <div className="scene-stage-labels">
        <span>{isBn ? "Content" : "Content"}</span>
        <span>{isBn ? "State" : "State"}</span>
      </div>
      <div className="scene-layout scene-layout--column">
        <div className="pdf-sheet">
          <span className="eyebrow">{isBn ? "PDF" : "PDF"}</span>
          <div className="pdf-lines" />
          <div className="pdf-lines short" />
          <div className="pdf-lines" />
          <div className="pdf-seal pdf-seal--ghost">{isBn ? "Trust প্রয়োজন" : "Trust needed"}</div>
        </div>
      </div>
    </div>
  );
}

function HashingScene({ lang }) {
  const isBn = lang === "bn";
  return (
    <div className="scene-stack">
      <div className="scene-stage-labels scene-stage-labels--hashing">
        <span>{isBn ? "Document" : "Document"}</span>
        <span>{isBn ? "ছোট পরিবর্তন" : "Tiny change"}</span>
        <span>{isBn ? "Hash" : "Hash"}</span>
        <span>{isBn ? "ভিন্ন hash" : "Different hash"}</span>
        <span>{isBn ? "পরের ধাপ" : "Next"}</span>
      </div>
      <div className="hashing-journey">
        <div className="hash-panel">
          <div className="pdf-sheet pdf-sheet--compact">
            <div className="pdf-lines" />
            <div className="pdf-lines short" />
            <div className="pdf-seal">{isBn ? "Amount: 10,000" : "Amount: 10,000"}</div>
          </div>
          <strong>{isBn ? "এবার document-টিকেই দেখা যাক।" : "Now let&apos;s look at the document itself."}</strong>
        </div>

        <div className="hash-panel">
          <div className="pdf-sheet pdf-sheet--compact pdf-sheet--changed">
            <div className="pdf-lines" />
            <div className="pdf-lines short" />
            <div className="pdf-seal pdf-seal--danger">{isBn ? "Amount: 100,000" : "Amount: 100,000"}</div>
          </div>
          <strong>{isBn ? "একটি ছোট পরিবর্তনও পুরো অর্থ বদলে দিতে পারে।" : "Even a tiny change can completely alter meaning."}</strong>
        </div>

        <div className="hash-panel">
          <div className="bit-cloud">
            <span>0</span>
            <span>1</span>
            <span>0</span>
            <span>1</span>
            <span>1</span>
            <span>0</span>
          </div>
          <div className="hash-box">SHA-256: 9c4e...61bf</div>
          <span>{isBn ? "আমরা document-এর একটি fingerprint তৈরি করি।" : "We create a fingerprint of the document."}</span>
        </div>

        <div className="hash-panel">
          <div className="bit-cloud bit-cloud--muted">
            <span>1</span>
            <span>1</span>
            <span>0</span>
            <span>0</span>
            <span>1</span>
            <span>1</span>
          </div>
          <div className="hash-box hash-box--danger">SHA-256: e1aa...7d2c</div>
          <span>{isBn ? "একটি character বদলালেই fingerprint সম্পূর্ণ বদলে যায়।" : "Change one character and the fingerprint completely changes."}</span>
        </div>

        <div className="hash-panel hash-panel--pipeline">
          <div className="hash-length-stack">
            <div className="hash-box hash-box--small">{isBn ? "File A → 64 chars" : "File A → 64 chars"}</div>
            <div className="hash-box hash-box--small">{isBn ? "File B → 64 chars" : "File B → 64 chars"}</div>
            <div className="hash-box hash-box--small">{isBn ? "File C → 64 chars" : "File C → 64 chars"}</div>
          </div>
          <div className="scene-arrow">→</div>
          <div className="hash-box hash-box--blue">{isBn ? "এই fingerprint-ই sign করা হয়" : "This fingerprint gets signed"}</div>
        </div>
      </div>
    </div>
  );
}

function SigningScene({ lang }) {
  const isBn = lang === "bn";
  return (
    <div className="scene-stack">
      <div className="scene-stage-labels scene-stage-labels--signing">
        <span>{isBn ? "Identity" : "Identity"}</span>
        <span>{isBn ? "Fingerprint" : "Fingerprint"}</span>
        <span>{isBn ? "Private key" : "Private key"}</span>
        <span>{isBn ? "Signature" : "Signature"}</span>
        <span>{isBn ? "Attached" : "Attached"}</span>
      </div>
      <div className="signing-journey">
        <div className="sign-panel">
          <div className="certificate-card">
            <span className="eyebrow">{isBn ? "Verified identity" : "Verified identity"}</span>
            <strong>CN=Rahim Uddin</strong>
            <span>{isBn ? "Certificate + public key" : "Certificate + public key"}</span>
          </div>
          <span>{isBn ? "এখন আমাদের কাছে verified identity আছে।" : "We now have a verified identity."}</span>
        </div>

        <div className="sign-panel">
          <div className="hash-box hash-box--blue">SHA-256: 9c4e...61bf</div>
          <span>{isBn ? "এবং document fingerprint-ও আছে।" : "And we have the document fingerprint."}</span>
        </div>

        <div className="sign-panel">
          <div className="vault-card">
            <div className="key-device key-device--private">
              <span>{isBn ? "Private Key" : "Private Key"}</span>
              <strong>{isBn ? "HSM / Smart Card / Secure vault" : "HSM / Smart Card / Secure vault"}</strong>
            </div>
          </div>
          <span>{isBn ? "শুধু owner-ই private key নিয়ন্ত্রণ করে।" : "Only the owner controls the private key."}</span>
        </div>

        <div className="sign-panel">
          <div className="signing-box">
            <span className="output-label">{isBn ? "Signing" : "Signing"}</span>
            <div className="scene-arrow scene-arrow--down">↓</div>
            <div className="signature-seal">{isBn ? "MEUCIQDx... signature blob" : "MEUCIQDx... signature blob"}</div>
          </div>
          <span>{isBn ? "Fingerprint private key দিয়ে sign করা হয়।" : "The fingerprint is signed using the private key."}</span>
        </div>

        <div className="sign-panel sign-panel--document">
          <div className="pdf-sheet pdf-sheet--compact">
            <div className="pdf-lines" />
            <div className="pdf-lines short" />
            <div className="pdf-seal">{isBn ? "Signed" : "Signed"}</div>
          </div>
          <div className="proof-list">
            <span>{isBn ? "Identity" : "Identity"}</span>
            <span>{isBn ? "Integrity" : "Integrity"}</span>
          </div>
          <span>{isBn ? "Signature document-এর সাথে যুক্ত হয় এবং দুটোই প্রমাণ করে।" : "The signature attaches to the document and proves both."}</span>
        </div>
      </div>
      <div className="signing-constraint">
        <div className="hash-box hash-box--danger">{isBn ? "ভুল key বা বদলে যাওয়া file → invalid" : "Wrong key or changed file → invalid"}</div>
        <div className="scene-arrow">→</div>
        <div className="hash-box hash-box--blue">{isBn ? "এখন যে কেউ এটি verify করতে পারে" : "Now anyone can verify it"}</div>
      </div>
    </div>
  );
}

function PackagingScene({ lang }) {
  const isBn = lang === "bn";
  return (
    <div className="scene-stack">
      <div className="scene-stage-labels">
        <span>{isBn ? "Parts" : "Pieces"}</span>
        <span>{isBn ? "Package" : "Package"}</span>
      </div>
      <div className="package-scene">
        <div className="package-item">{isBn ? "Document" : "Document"}</div>
        <div className="package-item">{isBn ? "Signature" : "Signature"}</div>
        <div className="package-item">{isBn ? "Certificate" : "Certificate"}</div>
        <div className="package-item is-wide">{isBn ? "CMS / PKCS#7 Bundle" : "CMS / PKCS#7 Bundle"}</div>
      </div>
    </div>
  );
}

function VerificationScene({ lang }) {
  const isBn = lang === "bn";
  return (
    <div className="scene-stack">
      <div className="scene-stage-labels scene-stage-labels--verification">
        <span>{isBn ? "Receiver" : "Receiver"}</span>
        <span>{isBn ? "Signed file" : "Signed file"}</span>
        <span>{isBn ? "Recompute" : "Recompute"}</span>
        <span>{isBn ? "Public key" : "Public key"}</span>
        <span>{isBn ? "Decision" : "Decision"}</span>
      </div>
      <div className="verification-journey">
        <div className="verify-panel">
          <div className="avatar-node avatar-node--receiver">
            <div className="avatar-head" />
            <div className="avatar-body" />
          </div>
          <strong>{isBn ? "এখন document-টি আরেকজন receiver-এর কাছে যায়।" : "Now someone else receives the document."}</strong>
        </div>

        <div className="verify-panel">
          <div className="pdf-sheet pdf-sheet--compact">
            <div className="pdf-lines" />
            <div className="pdf-lines short" />
            <div className="pdf-seal">{isBn ? "Signed by: Rahim Uddin" : "Signed by: Rahim Uddin"}</div>
          </div>
          <strong>{isBn ? "Signature দেখা যাচ্ছে। কিন্তু এটি কি valid?" : "The signature is visible. But is it valid?"}</strong>
        </div>

        <div className="verify-panel">
          <div className="verify-grid">
            <div className="verify-card">
              <span>{isBn ? "আবার তৈরি করা hash" : "Recomputed hash"}</span>
              <strong>9c4e...61bf</strong>
            </div>
            <div className="verify-card">
              <span>{isBn ? "Signature থেকে পাওয়া hash" : "Hash from signature"}</span>
              <strong>9c4e...61bf</strong>
            </div>
          </div>
          <strong>{isBn ? "System document fingerprint আবার হিসাব করে।" : "The system recomputes the document fingerprint."}</strong>
        </div>

        <div className="verify-panel">
          <div className="certificate-card">
            <span className="eyebrow">{isBn ? "Public key" : "Public key"}</span>
            <strong>{isBn ? "Signer certificate থেকে" : "From signer certificate"}</strong>
            <span>{isBn ? "শুধু verification-এর জন্য ব্যবহৃত" : "Used for verification only"}</span>
          </div>
          <strong>{isBn ? "Signature verify করতে public key ব্যবহার করা হয়।" : "The public key is used to verify the signature."}</strong>
        </div>

        <div className="verify-panel">
          <div className="verify-split">
            <div className="verify-card verify-card--valid">
              <span>{isBn ? "Case 1" : "Case 1"}</span>
              <strong>{isBn ? "VALID" : "VALID"}</strong>
              <span>{isBn ? "Hash মিলে গেছে" : "Hashes match"}</span>
            </div>
            <div className="verify-card verify-card--invalid">
              <span>{isBn ? "Case 2" : "Case 2"}</span>
              <strong>{isBn ? "INVALID" : "INVALID"}</strong>
              <span>{isBn ? "বদলে যাওয়া file বা wrong key" : "Changed file or wrong key"}</span>
            </div>
          </div>
          <strong>{isBn ? "সবকিছু মিললে valid। কিছু বদলালেই fail।" : "If everything matches, it is valid. If anything changed, it fails."}</strong>
        </div>
      </div>
      <div className="verification-outcomes">
        <div className="proof-list">
          <span>{isBn ? "Document বদলায়নি" : "Document not changed"}</span>
          <span>{isBn ? "Claimed identity-ই sign করেছে" : "Signed by claimed identity"}</span>
          <span>{isBn ? "Cryptographically valid" : "Cryptographically valid"}</span>
        </div>
        <div className="scene-arrow">→</div>
        <div className="hash-box hash-box--blue">{isBn ? "কিন্তু certificate-টিকে কি trust করবেন?" : "But should you trust the certificate?"}</div>
      </div>
    </div>
  );
}

function TrustScene({ lang }) {
  const isBn = lang === "bn";
  return (
    <div className="scene-stack">
      <div className="scene-stage-labels scene-stage-labels--trust">
        <span>{isBn ? "সন্দেহ" : "Doubt"}</span>
        <span>CA</span>
        <span>{isBn ? "Chain" : "Chain"}</span>
        <span>{isBn ? "Root" : "Root"}</span>
        <span>{isBn ? "Status" : "Status"}</span>
      </div>
      <div className="trust-journey">
        <div className="trust-panel">
          <div className="verify-card verify-card--invalid">
            <span>{isBn ? "Signature" : "Signature"}</span>
            <strong>VALID</strong>
            <span>{isBn ? "Issuer: Unknown" : "Issuer: Unknown"}</span>
          </div>
          <strong>{isBn ? "Signature valid, কিন্তু issuer-কে কি trust করবেন?" : "The signature is valid, but do you trust who issued it?"}</strong>
        </div>

        <div className="trust-panel">
          <div className="certificate-card">
            <span className="eyebrow">{isBn ? "Certificate Authority" : "Certificate Authority"}</span>
            <strong>{isBn ? "Trusted CA certificate issue করে" : "Trusted CA issues certificates"}</strong>
            <span>{isBn ? "একজন issuer identity-র জন্য vouch করে" : "Identity is vouched for by an issuer"}</span>
          </div>
          <strong>{isBn ? "Certificate trusted authority-রা issue করে।" : "Certificates are issued by trusted authorities."}</strong>
        </div>

        <div className="trust-panel">
          <div className="chain-scene chain-scene--compact">
            <div className="chain-node">{isBn ? "User Certificate" : "User Certificate"}</div>
            <div className="chain-link" />
            <div className="chain-node">{isBn ? "Intermediate CA" : "Intermediate CA"}</div>
            <div className="chain-link" />
            <div className="chain-node">{isBn ? "Root CA" : "Root CA"}</div>
          </div>
          <strong>{isBn ? "Trust chain আকারে তৈরি হয়।" : "Trust is built as a chain."}</strong>
        </div>

        <div className="trust-panel">
          <div className="root-anchor">
            <div className="chain-node">{isBn ? "Root Trust Anchor" : "Root Trust Anchor"}</div>
            <div className="trust-store-list">
              <span>{isBn ? "OS trust store" : "OS trust store"}</span>
              <span>{isBn ? "Browser trust store" : "Browser trust store"}</span>
              <span>{isBn ? "System policy" : "System policy"}</span>
            </div>
          </div>
          <strong>{isBn ? "Root authority-কে আপনার system trust করে।" : "Root authorities are trusted by your system."}</strong>
        </div>

        <div className="trust-panel">
          <div className="ocsp-panel ocsp-panel--scene">
            <div className="chain-rail">
              <span>{isBn ? "User" : "User"}</span>
              <span>{isBn ? "Intermediate" : "Intermediate"}</span>
              <span>{isBn ? "Root" : "Root"}</span>
              <span>OCSP</span>
            </div>
            <div className="ocsp-badges">
              <span className="ocsp-badge">{isBn ? "Chain verified" : "Chain verified"}</span>
              <span className="ocsp-badge ocsp-badge--good">OCSP: GOOD</span>
            </div>
          </div>
          <strong>{isBn ? "System chain-এর প্রতিটি link validate করে এবং revocation status check করে।" : "The system validates each link and checks revocation status."}</strong>
        </div>
      </div>
      <div className="trust-final">
        <div className="proof-list">
          <span>{isBn ? "Identity" : "Identity"}</span>
          <span>{isBn ? "Integrity" : "Integrity"}</span>
          <span>{isBn ? "Signature" : "Signature"}</span>
          <span>Chain</span>
          <span>{isBn ? "Revocation" : "Revocation"}</span>
        </div>
        <div className="scene-arrow">→</div>
        <div className="hash-box hash-box--blue">{isBn ? "এখন document-টি সত্যিকারের trusted" : "Now the document is truly trusted"}</div>
      </div>
    </div>
  );
}

function UseCasesScene({ lang }) {
  const isBn = lang === "bn";
  return (
    <div className="scene-stack">
      <div className="scene-stage-labels">
        <span>{isBn ? "Crypto" : "Crypto"}</span>
        <span>{isBn ? "Workflow" : "Workflow"}</span>
      </div>
      <div className="use-cases-scene">
        <div>{isBn ? "Banking" : "Banking"}</div>
        <div>eKYC</div>
        <div>{isBn ? "Contracts" : "Contracts"}</div>
        <div>{isBn ? "Government" : "Government"}</div>
        <div>{isBn ? "Procurement" : "Procurement"}</div>
        <div>{isBn ? "Remote Approval" : "Remote Approval"}</div>
      </div>
    </div>
  );
}

function HashLab({ lang }) {
  const isBn = lang === "bn";
  const [text, setText] = useState(INITIAL_HASH_TEXT);
  const [hashHex, setHashHex] = useState("");
  const [baselineHash, setBaselineHash] = useState("");
  const [changedHash, setChangedHash] = useState("");

  useEffect(() => {
    let active = true;

    digestText(INITIAL_HASH_TEXT).then((value) => {
      if (active) {
        setBaselineHash(value);
      }
    });

    digestText(text).then((value) => {
      if (active) {
        setHashHex(value);
      }
    });

    digestText(INITIAL_HASH_CHANGED_TEXT).then((value) => {
      if (active) {
        setChangedHash(value);
      }
    });

    return () => {
      active = false;
    };
  }, [text]);

  const diffCount = countDiff(baselineHash, hashHex);
  const changedVsOriginal = countDiff(baselineHash, changedHash);
  const normalizedText = text.replace(/\r\n/g, "\n");
  const quickExample =
    normalizedText === "Hello" ? "hello" : normalizedText === "hello" ? "Hello" : "Hello";

  return (
    <details className="deep-dive" open>
      <summary>{isBn ? "নিজে চেষ্টা করুন: একটি character বদলান" : "Try it yourself: change one character"}</summary>
      <div className="deep-dive-body">
        <p>{isBn ? "Text লিখুন বা document excerpt paste করুন। Hash সঙ্গে সঙ্গে update হবে। ছোট edit-ও পুরো ভিন্ন fingerprint তৈরি করে।" : "Type text or paste a document excerpt. The hash updates instantly. A tiny edit creates a completely different fingerprint."}</p>
        <div className="demo-actions">
          <button className="action-button" type="button" onClick={() => setText("Hello")}>
            {isBn ? "Use: Hello" : "Use: Hello"}
          </button>
          <button className="action-button action-button--ghost" type="button" onClick={() => setText(quickExample)}>
            {isBn ? "Case বদলান" : "Toggle case"}
          </button>
          <button
            className="action-button action-button--ghost"
            type="button"
            onClick={() => setText(INITIAL_HASH_TEXT)}
          >
            {isBn ? "Document reset" : "Reset document"}
          </button>
        </div>
        <textarea
          className="code-input"
          value={text}
          onChange={(event) => setText(event.target.value)}
          spellCheck="false"
        />
        <div className="hash-compare">
          <div className="document-card">
            <span className="output-label">{isBn ? "Original document" : "Original document"}</span>
            <strong>Amount: 500000 BDT</strong>
            <code>{baselineHash || "Computing..."}</code>
          </div>
          <div className="document-card">
            <span className="output-label">{isBn ? "Tiny change" : "Tiny change"}</span>
            <strong>Amount: 900000 BDT</strong>
            <code>{changedHash || "Computing..."}</code>
          </div>
        </div>
        <div className="hash-output">
          <div>
            <span className="output-label">SHA-256</span>
            <code>{hashHex || "Computing..."}</code>
          </div>
          <div>
            <span className="output-label">{isBn ? "Changed positions" : "Changed positions"}</span>
            <strong>{diffCount}</strong>
          </div>
        </div>
        <div className="info-grid">
          <div>
            <strong>{isBn ? "Deterministic" : "Deterministic"}</strong>
            <span>{isBn ? "একই input সবসময় একই fingerprint তৈরি করে।" : "The same input always produces the same fingerprint."}</span>
          </div>
          <div>
            <strong>{isBn ? "Fixed length" : "Fixed length"}</strong>
            <span>{isBn ? "File size যাই হোক, SHA-256 সবসময় একই output size দেয়।" : "SHA-256 always returns the same output size, regardless of file size."}</span>
          </div>
          <div>
            <strong>{isBn ? "Hard to collide" : "Hard to collide"}</strong>
            <span>{isBn ? "বাস্তবে দুইটি আলাদা document-এর একই hash হওয়ার কথা নয়।" : "Two different documents should not produce the same hash in practice."}</span>
          </div>
        </div>
        <p className="identity-transition">{isBn ? `Original আর tiny change ${changedVsOriginal} position-এ ভিন্ন। এখন আমরা জানি document বদলেছে কি না। কিন্তু approve করেছিল কে?` : `Original vs tiny change differs in ${changedVsOriginal} positions. We now know if the document has changed. But how do we prove who approved it?`}</p>
      </div>
    </details>
  );
}

function SigningLab({ lang }) {
  const isBn = lang === "bn";
  const [mode, setMode] = useState("HSM");
  const [signature, setSignature] = useState("");
  const [hashHex, setHashHex] = useState("");
  const [busy, setBusy] = useState(false);
  const [text, setText] = useState(INITIAL_HASH_TEXT);

  useEffect(() => {
    let active = true;

    digestText(text).then((value) => {
      if (active) {
        setHashHex(value);
      }
    });

    return () => {
      active = false;
    };
  }, [text]);

  const handleSign = async () => {
    setBusy(true);
    try {
      const keyPair = await crypto.subtle.generateKey(
        {
          name: "RSA-PSS",
          modulusLength: 2048,
          publicExponent: new Uint8Array([1, 0, 1]),
          hash: "SHA-256",
        },
        true,
        ["sign", "verify"],
      );

      const fingerprint = await digestText(text);
      const signed = await crypto.subtle.sign(
        { name: "RSA-PSS", saltLength: 32 },
        keyPair.privateKey,
        encoder.encode(fingerprint),
      );

      setSignature(toBase64(signed));
    } finally {
      setBusy(false);
    }
  };

  return (
    <details className="deep-dive" open>
      <summary>{isBn ? "নিজে sign করুন: fingerprint + private key" : "Try signing: fingerprint + private key"}</summary>
      <div className="deep-dive-body">
        <p>{isBn ? "Signing পুরো document encrypt করে না। এটি document fingerprint-এর উপর private key operation চালিয়ে একটি cryptographic blob তৈরি করে।" : "Signing does not encrypt the whole document. It applies the private key operation to the document fingerprint and produces a cryptographic blob."}</p>
        <div className="mode-switch">
          {["HSM", "Smart Card", "Mobile"].map((item) => (
            <button
              key={item}
              type="button"
              className={mode === item ? "chip is-active" : "chip"}
              onClick={() => setMode(item)}
            >
              {item}
            </button>
          ))}
        </div>
        <p className="demo-note">
          {isBn ? <>Selected flow: <strong>{mode}</strong>. Demo browser-এর ভিতরে fingerprint string sign করে private key step দেখায়।</> : <>Flow selected: <strong>{mode}</strong>. Demo signs the fingerprint string in-browser to illustrate the private key step.</>}
        </p>
        <textarea
          className="code-input"
          value={text}
          onChange={(event) => setText(event.target.value)}
          spellCheck="false"
        />
        <div className="hash-output">
          <div>
            <span className="output-label">{isBn ? "Hash" : "Hash"}</span>
            <code>{hashHex || "Computing..."}</code>
          </div>
          <div>
            <span className="output-label">{isBn ? "Operation" : "Operation"}</span>
            <strong>{isBn ? "Private key sign" : "Private key sign"}</strong>
          </div>
        </div>
        <button className="action-button" type="button" onClick={handleSign} disabled={busy}>
          {busy ? (isBn ? "Signing..." : "Signing...") : (isBn ? "এই fingerprint sign করুন" : "Sign this fingerprint")}
        </button>
        {signature ? (
          <div className="signature-output">
            <span className="output-label">{isBn ? "Signature (Base64)" : "Signature (Base64)"}</span>
            <code>{signature.slice(0, 144)}...</code>
            <p className="demo-note">
              {isBn ? "Signature readable document নয়। এটি এমন একটি cryptographic blob যা অন্যরা verify করতে পারে।" : "Signature != readable document. It is a cryptographic blob others can verify."}
            </p>
          </div>
        ) : null}
        <div className="info-grid">
          <div>
            <strong>{isBn ? "Private key operation" : "Private key operation"}</strong>
            <span>{isBn ? "Signing signer-এর private key দিয়েই হয়, public key দিয়ে নয়।" : "Signing happens with the signer's private key, not with the public key."}</span>
          </div>
          <div>
            <strong>{isBn ? "পুরো document encryption নয়" : "Not full-document encryption"}</strong>
            <span>{isBn ? "System পুরো file ciphertext বানায় না, hash-টিকেই sign করে।" : "The system signs the hash, not the entire file byte-for-byte as ciphertext."}</span>
          </div>
          <div>
            <strong>{isBn ? "Typical algorithms" : "Typical algorithms"}</strong>
            <span>{isBn ? "বাস্তব system-এ policy আর infrastructure অনুযায়ী RSA বা ECDSA ব্যবহৃত হয়।" : "Real systems often use RSA or ECDSA, depending on policy and infrastructure."}</span>
          </div>
        </div>
        <p className="identity-transition">{isBn ? "Signature তৈরি হয়েছে। এখন যে কেউ দেখে নিতে পারে এটি valid কি না।" : "The signature is created. Now anyone can check whether it is valid."}</p>
      </div>
    </details>
  );
}

function VerificationLab({ lang }) {
  const isBn = lang === "bn";
  const [signatureState, setSignatureState] = useState(null);
  const [docText, setDocText] = useState(VERIFY_SOURCE_TEXT);
  const [result, setResult] = useState(null);
  const [busy, setBusy] = useState(false);

  const signOriginal = async () => {
    const keyPair = await crypto.subtle.generateKey(
      {
        name: "RSA-PSS",
        modulusLength: 2048,
        publicExponent: new Uint8Array([1, 0, 1]),
        hash: "SHA-256",
      },
      true,
      ["sign", "verify"],
    );

    const signature = await crypto.subtle.sign(
      { name: "RSA-PSS", saltLength: 32 },
      keyPair.privateKey,
      encoder.encode(VERIFY_SOURCE_TEXT),
    );

    setSignatureState({ keyPair, signature });
    setDocText(VERIFY_SOURCE_TEXT);
    setResult(null);
  };

  const verifyCurrent = async () => {
    if (!signatureState) {
      return;
    }

    setBusy(true);
    try {
      const verified = await crypto.subtle.verify(
        { name: "RSA-PSS", saltLength: 32 },
        signatureState.keyPair.publicKey,
        signatureState.signature,
        encoder.encode(docText),
      );

      const currentHash = await digestText(docText);
      const originalHash = await digestText(VERIFY_SOURCE_TEXT);
      const publicKey = await crypto.subtle.exportKey("spki", signatureState.keyPair.publicKey);
      setResult({
        verified,
        currentHash,
        originalHash,
        publicKey: toBase64(publicKey),
      });
    } finally {
      setBusy(false);
    }
  };

  return (
    <details className="deep-dive" open>
      <summary>{isBn ? "নিজে verify করুন: public key check" : "Verify it yourself: public key check"}</summary>
      <div className="deep-dive-body">
        <p>{isBn ? "Verification হলো public-key operation। Verifier document hash আবার বের করে, signature check করে, তারপর সিদ্ধান্ত নেয় signature এখনো valid কি না।" : "Verification is a public-key operation. The verifier recomputes the document hash, checks the signature, and decides whether the signature is still valid."}</p>
        <div className="demo-actions">
          <button className="action-button" type="button" onClick={signOriginal}>
            {isBn ? "Original signature তৈরি করুন" : "Generate original signature"}
          </button>
          <button
            className="action-button action-button--ghost"
            type="button"
            onClick={verifyCurrent}
            disabled={!signatureState || busy}
          >
            {busy ? (isBn ? "Verifying..." : "Verifying...") : (isBn ? "বর্তমান document verify করুন" : "Verify current document")}
          </button>
        </div>
        <textarea
          className="code-input"
          value={docText}
          onChange={(event) => setDocText(event.target.value)}
          spellCheck="false"
        />
        <div className="hash-output">
          <div>
            <span className="output-label">{isBn ? "Public key" : "Public key"}</span>
            <code>
              {result?.publicKey
                ? `${result.publicKey.slice(0, 88)}...`
                : signatureState
                  ? (isBn ? "Verify-এর পর দেখা যাবে" : "Ready after verify")
                  : (isBn ? "আগে signature তৈরি করুন" : "Generate a signature first")}
            </code>
          </div>
          <div>
            <span className="output-label">{isBn ? "Rule" : "Rule"}</span>
            <strong>{isBn ? "যে কেউ verify করতে পারে" : "Anyone can verify"}</strong>
          </div>
        </div>
        {result ? (
          <>
            <div className={result.verified ? "verify-result is-valid" : "verify-result is-invalid"}>
              <strong>{result.verified ? "VALID" : "INVALID"}</strong>
              <span>{isBn ? "Original" : "Original"}: {result.originalHash.slice(0, 16)}...</span>
              <span>{isBn ? "Current" : "Current"}: {result.currentHash.slice(0, 16)}...</span>
            </div>
            <div className="verify-grid">
              <div className="verify-card">
                <span>{isBn ? "Expected hash" : "Expected hash"}</span>
                <strong>{result.originalHash.slice(0, 16)}...</strong>
              </div>
              <div className="verify-card">
                <span>{isBn ? "Current hash" : "Current hash"}</span>
                <strong>{result.currentHash.slice(0, 16)}...</strong>
              </div>
            </div>
          </>
        ) : null}
        <div className="info-grid">
          <div>
            <strong>{isBn ? "Public key operation" : "Public key operation"}</strong>
            <span>{isBn ? "Verifier certificate-এর public key ব্যবহার করে, private key কখনো নয়।" : "The verifier uses the public key from the certificate, never the private key."}</span>
          </div>
          <div>
            <strong>{isBn ? "Hash তুলনা" : "Compare hashes"}</strong>
            <span>{isBn ? "Signature check আর recomputed hash দুটোই মিললে তবেই verification সফল হয়।" : "Verification succeeds only when the signature check and recomputed hash both match."}</span>
          </div>
          <div>
            <strong>{isBn ? "Independent trust check" : "Independent trust check"}</strong>
            <span>{isBn ? "যে কোনো recipient একই process repeat করে একই result পেতে পারে।" : "Any recipient can repeat the same process and reach the same result."}</span>
          </div>
        </div>
        <p className="identity-transition">{isBn ? "Signature valid হতে পারে। কিন্তু certificate-টিকেও কি trust করবেন?" : "The signature may be valid. But should you trust the certificate itself?"}</p>
      </div>
    </details>
  );
}

function TrustLab({ lang }) {
  const isBn = lang === "bn";
  const [status, setStatus] = useState("GOOD");
  const [checking, setChecking] = useState(false);
  const [lastStatus, setLastStatus] = useState(null);

  const runCheck = () => {
    setChecking(true);
    setLastStatus(null);
    window.setTimeout(() => {
      setChecking(false);
      setLastStatus(status);
    }, 900);
  };

  return (
    <details className="deep-dive" open>
      <summary>{isBn ? "Trust দেখুন: chain + revocation" : "Inspect trust: chain + revocation"}</summary>
      <div className="deep-dive-body">
        <p>{isBn ? "Valid signature-এর পরও trusted issuer দরকার। Verifier certificate chain ধরে trusted root পর্যন্ত উঠে যায়, তারপর দেখে certificate revoke হয়েছে কি না।" : "A valid signature still needs a trusted issuer. The verifier checks the certificate chain upward to a trusted root, then confirms the certificate has not been revoked."}</p>
        <div className="certificate-table">
          <div>
            <span>{isBn ? "Subject" : "Subject"}</span>
            <strong>CN=Rima Akter, OU=Corporate Signer</strong>
          </div>
          <div>
            <span>{isBn ? "Issuer" : "Issuer"}</span>
            <strong>CN=Bangladesh Enterprise Issuing CA</strong>
          </div>
          <div>
            <span>{isBn ? "Validity" : "Validity"}</span>
            <strong>2026-01-01 to 2027-01-01</strong>
          </div>
          <div>
            <span>{isBn ? "Serial" : "Serial"}</span>
            <strong>74:C2:91:8F:4B</strong>
          </div>
        </div>

        <div className="chain-rail">
          <span>{isBn ? "User Cert" : "User Cert"}</span>
          <span>{isBn ? "Intermediate CA" : "Intermediate CA"}</span>
          <span>{isBn ? "Root CA" : "Root CA"}</span>
          <span>{isBn ? "Trusted System" : "Trusted System"}</span>
        </div>

        <div className="info-grid">
          <div>
            <strong>{isBn ? "Trust store" : "Trust store"}</strong>
            <span>{isBn ? "Operating system আর browser trusted root certificate নিয়ে আসে।" : "Operating systems and browsers ship with trusted root certificates."}</span>
          </div>
          <div>
            <strong>{isBn ? "Chain validation" : "Chain validation"}</strong>
            <span>{isBn ? "প্রতিটি certificate পরের issuer-এর সাথে check হয় যতক্ষণ না root anchor-এ পৌঁছায়।" : "Each certificate is checked against the next issuer until the root anchor is reached."}</span>
          </div>
          <div>
            <strong>{isBn ? "OCSP vs CRL" : "OCSP vs CRL"}</strong>
            <span>{isBn ? "OCSP live status জিজ্ঞেস করে। CRL সময় সময় revocation list বিতরণ করে।" : "OCSP asks for live status. CRL distributes revocation lists periodically."}</span>
          </div>
        </div>

        <div className="ocsp-panel">
          <label htmlFor="ocsp-status">{isBn ? "Simulation target" : "Simulation target"}</label>
          <select
            id="ocsp-status"
            value={status}
            onChange={(event) => setStatus(event.target.value)}
          >
            <option value="GOOD">GOOD</option>
            <option value="REVOKED">REVOKED</option>
            <option value="UNKNOWN">UNKNOWN</option>
          </select>
          <button className="action-button" type="button" onClick={runCheck} disabled={checking}>
            {checking ? (isBn ? "Revocation check হচ্ছে..." : "Checking revocation...") : (isBn ? "OCSP simulation চালান" : "Run OCSP simulation")}
          </button>
          {lastStatus ? (
            <div className={`ocsp-result ocsp-result--${lastStatus.toLowerCase()}`}>
              {isBn ? "OCSP Response" : "OCSP Response"}: {lastStatus}
            </div>
          ) : null}
        </div>
        <p className="identity-transition">{isBn ? "Trust একটি single step নয়। এটি একটি system: identity, hashing, signing, verification, chain validation, আর status check একসাথে কাজ করে।" : "Trust is not a single step. It is a system: identity, hashing, signing, verification, chain validation, and status checks working together."}</p>
      </div>
    </details>
  );
}

function EndToEndPlayground({ copy }) {
  const [text, setText] = useState("Contract ID: 8734\nSigner: Tania Islam\nAmount: 220000 BDT");
  const [hashHex, setHashHex] = useState("");
  const [signature, setSignature] = useState("");
  const [verification, setVerification] = useState(null);
  const [keyPair, setKeyPair] = useState(null);

  useEffect(() => {
    let active = true;

    digestText(text).then((value) => {
      if (active) {
        setHashHex(value);
      }
    });

    return () => {
      active = false;
    };
  }, [text]);

  const generateSignature = async () => {
    const nextKeyPair =
      keyPair ||
      (await crypto.subtle.generateKey(
        {
          name: "RSA-PSS",
          modulusLength: 2048,
          publicExponent: new Uint8Array([1, 0, 1]),
          hash: "SHA-256",
        },
        true,
        ["sign", "verify"],
      ));

    if (!keyPair) {
      setKeyPair(nextKeyPair);
    }

    const signed = await crypto.subtle.sign(
      { name: "RSA-PSS", saltLength: 32 },
      nextKeyPair.privateKey,
      encoder.encode(text),
    );

    setSignature(toBase64(signed));
    setVerification(null);
  };

  const verifySignature = async () => {
    if (!keyPair || !signature) {
      return;
    }

    const verified = await crypto.subtle.verify(
      { name: "RSA-PSS", saltLength: 32 },
      keyPair.publicKey,
      fromBase64(signature),
      encoder.encode(text),
    );

    setVerification(verified);
  };

  return (
    <div className="playground-grid">
      <textarea
        className="code-input code-input--large"
        value={text}
        onChange={(event) => setText(event.target.value)}
        spellCheck="false"
      />

      <div className="playground-output">
        <div className="stack-card">
          <span className="output-label">{copy.endToEndOutput.hash}</span>
          <code>{hashHex || "..."}</code>
        </div>
        <div className="demo-actions">
          <button className="action-button" type="button" onClick={generateSignature}>
            {copy.endToEndButtons.sign}
          </button>
          <button
            className="action-button action-button--ghost"
            type="button"
            onClick={verifySignature}
            disabled={!signature}
          >
            {copy.endToEndButtons.verify}
          </button>
        </div>
        <div className="stack-card">
          <span className="output-label">{copy.endToEndOutput.signature}</span>
          <code>{signature ? `${signature.slice(0, 160)}...` : copy.endToEndOutput.noSignature}</code>
        </div>
        <div className={verification === null ? "playground-status" : verification ? "playground-status is-valid" : "playground-status is-invalid"}>
          {verification === null ? copy.endToEndOutput.pending : verification ? copy.endToEndOutput.valid : copy.endToEndOutput.invalid}
        </div>
      </div>
    </div>
  );
}

const encoder = new TextEncoder();

async function digestText(text) {
  const buffer = await crypto.subtle.digest("SHA-256", encoder.encode(text));
  return [...new Uint8Array(buffer)].map((byte) => byte.toString(16).padStart(2, "0")).join("");
}

function countDiff(left, right) {
  if (!left || !right || left.length !== right.length) {
    return 0;
  }

  let total = 0;
  for (let index = 0; index < left.length; index += 1) {
    if (left[index] !== right[index]) {
      total += 1;
    }
  }
  return total;
}

function toBase64(buffer) {
  const bytes = new Uint8Array(buffer);
  let binary = "";
  bytes.forEach((byte) => {
    binary += String.fromCharCode(byte);
  });
  return window.btoa(binary);
}

function fromBase64(value) {
  const binary = window.atob(value);
  const bytes = new Uint8Array(binary.length);
  for (let index = 0; index < binary.length; index += 1) {
    bytes[index] = binary.charCodeAt(index);
  }
  return bytes.buffer;
}

export default App;
