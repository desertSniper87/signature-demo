import { useEffect, useLayoutEffect, useRef, useState, startTransition } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

const INITIAL_HASH_TEXT = "Loan Agreement\nBorrower: Rahim Uddin\nAmount: 500000 BDT";
const INITIAL_HASH_CHANGED_TEXT = "Loan Agreement\nBorrower: Rahim Uddin\nAmount: 900000 BDT";
const VERIFY_SOURCE_TEXT = "Board Resolution\nApproved by: Ayesha Khan\nDate: 08 Apr 2026";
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

const STEPS = [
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
    question: "Verifier কেন এই certificate-কে মানবে?",
    title: "Trust জাদু নয়। এটি একটি chain.",
    plain: "Trust comes from certificate hierarchy and status checks.",
    intro:
      "Subscriber certificate, issuing CA, intermediate trust, root trust, revocation status. এই chain explain না করলে signature শুধু magic trick মনে হয়।",
    stageTitle: "Trust chain",
    summary: [
      "Trust flows upward through certificate hierarchy.",
      "OCSP and revocation checks keep trust alive after issuance.",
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
];

function App() {
  const rootRef = useRef(null);
  const sceneRef = useRef(null);
  const stepRefs = useRef([]);
  const [activeStep, setActiveStep] = useState(0);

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

  return (
    <div className="app-shell" ref={rootRef}>
      <header className="hook-block">
        <div className="hook-sticky">
          <div className="hook-scene">
            <div className="hook-document">
              <span className="eyebrow">Document</span>
              <div className="pdf-lines" />
              <div className="pdf-lines short" />
              <div className="pdf-lines" />
              <div className="pdf-lines short" />
            </div>
            <div className="hook-ghost hook-ghost--one" />
            <div className="hook-ghost hook-ghost--two" />
            <div className="hook-questions">
              <span>Who signed this?</span>
              <span>Was it changed?</span>
              <span>Can I trust the signer?</span>
            </div>
            <div className="hook-beam" />
          </div>
        </div>

        <div className="hook-copy">
          <section className="hook-panel">
            <p className="eyebrow">Step 0 / Hook</p>
            <h1>
              A document can look complete.
              <br />
              But can you trust it?
            </h1>
            <p className="hero-text">
              Anyone can create a file. Trust is harder. Appearance alone cannot
              prove who signed it, whether it changed, or whether the signer should
              be believed.
            </p>
          </section>

          <section className="hook-panel">
            <p className="eyebrow">Doubt</p>
            <h2>একই file-এর একাধিক রূপ থাকতে পারে.</h2>
            <p className="hero-text">
              Sender name বদলাতে পারে, content edit হতে পারে, signature line fake
              হতে পারে. A normal digital document is fragile until trust is built.
            </p>
          </section>

          <section className="hook-panel">
            <p className="eyebrow">Three Questions</p>
            <ul className="hook-list">
              <li>Who signed this?</li>
              <li>Was it changed?</li>
              <li>Can I trust the signer?</li>
            </ul>
          </section>

          <section className="hook-panel">
            <p className="eyebrow">Transformation</p>
            <h2>Trust does not come from appearance. It is built.</h2>
            <p className="hero-text">
              Scroll to see how a plain document moves through identity, hashing,
              signing, verification, and trust.
            </p>
            <div className="hero-links">
              <a href="#story">Start the journey</a>
              <a href="#playground">Skip to playground</a>
            </div>
          </section>
        </div>
      </header>

      <main className="story-shell" id="story">
        <aside className="scene-column">
          <div className="scene-sticky">
            <div className="scene-frame" ref={sceneRef}>
              <Scene step={STEPS[activeStep]} />
            </div>
            <div className="scene-meta">
              <p className="eyebrow">Current Stage</p>
              <h2>{STEPS[activeStep].stageTitle}</h2>
              <p className="scene-question">{STEPS[activeStep].question}</p>
              <p>{STEPS[activeStep].intro}</p>
              <p className="scene-plain">{STEPS[activeStep].plain}</p>
              <div className="progress-list">
                {STEPS.map((step, index) => (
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
          {STEPS.map((step, index) => (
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
              <DeepDive stepId={step.id} />
            </article>
          ))}
        </section>
      </main>

      <section className="playground-section" id="playground">
        <div className="section-heading">
          <p className="eyebrow">End-to-End Playground</p>
          <h2>নিজে করে দেখুন: hash → sign → verify → status check</h2>
          <p>
            এটি production signer নয়, browser-based educational simulator. কিন্তু
            concept flow বাস্তবের কাছাকাছি।
          </p>
        </div>
        <EndToEndPlayground />
      </section>

      <section className="closing-card">
        <p className="eyebrow">Why This Matters</p>
        <h2>শেষ পর্যন্ত digital signature crypto feature নয়. এটি trust infrastructure.</h2>
        <p>
          যখন identity, signature, certificate, chain, and revocation together
          work, তখন document শুধু signed হয় না, it becomes defensible.
        </p>
        <div className="closing-links">
          <a href="https://cca.gov.bd" target="_blank" rel="noreferrer">
            Bangladesh CCA
          </a>
          <a href="#story">Back to journey</a>
        </div>
      </section>
    </div>
  );
}

function DeepDive({ stepId }) {
  if (stepId === "identity") {
    return <IdentityLab />;
  }

  if (stepId === "document") {
    return (
      <details className="deep-dive">
        <summary>কেন plain document যথেষ্ট নয়</summary>
        <div className="deep-dive-body">
          <div className="document-card">
            <span className="doc-line">Document: Board Approval.pdf</span>
            <span className="doc-line">Status: content exists</span>
            <span className="doc-line doc-line--warn">Status: authenticity not proven</span>
          </div>
          <p>
            A document can be readable, shareable, and even approved in conversation,
            while still lacking cryptographic proof of origin and integrity.
          </p>
        </div>
      </details>
    );
  }

  if (stepId === "hashing") {
    return <HashLab />;
  }

  if (stepId === "signing") {
    return <SigningLab />;
  }

  if (stepId === "packaging") {
    return (
      <details className="deep-dive">
        <summary>CMS / PKCS#7 bundle inspect করুন</summary>
        <div className="deep-dive-body">
          <div className="package-stack">
            <div>Document bytes</div>
            <div>Signature value</div>
            <div>Signer certificate</div>
            <div>Chain / metadata</div>
          </div>
          <p>
            Packaging means the verifier does not need to guess which certificate
            or metadata belongs with the signature. Trust material travels with the file.
          </p>
        </div>
      </details>
    );
  }

  if (stepId === "verification") {
    return <VerificationLab />;
  }

  if (stepId === "trust") {
    return <TrustLab />;
  }

  return (
    <details className="deep-dive">
      <summary>বাস্তব workflow map</summary>
      <div className="deep-dive-body">
        <div className="use-case-rail">
          <span>Banking forms</span>
          <span>eKYC consent</span>
          <span>Contracts</span>
          <span>Government approvals</span>
          <span>ADSS / CSC / HSM flows</span>
        </div>
        <div className="chain-rail">
          <span>User / Portal</span>
          <span>CSC / ADSS</span>
          <span>HSM Signer</span>
          <span>OCSP / Verifier</span>
        </div>
        <p>
          In real deployments, the crypto matters because it removes business ambiguity.
          Less courier, less paper routing, better proof, cleaner audit.
        </p>
      </div>
    </details>
  );
}

function Scene({ step }) {
  return (
    <div className={`scene scene--${step.id}`}>
      {step.id === "identity" && <IdentityScene />}
      {step.id === "document" && <DocumentScene />}
      {step.id === "hashing" && <HashingScene />}
      {step.id === "signing" && <SigningScene />}
      {step.id === "packaging" && <PackagingScene />}
      {step.id === "verification" && <VerificationScene />}
      {step.id === "trust" && <TrustScene />}
      {step.id === "use-cases" && <UseCasesScene />}
    </div>
  );
}

function IdentityScene() {
  return (
    <div className="scene-stack">
      <div className="scene-stage-labels scene-stage-labels--identity">
        <span>Signer</span>
        <span>Doubt</span>
        <span>Verification</span>
        <span>Certificate</span>
        <span>Keys</span>
      </div>
      <div className="identity-journey">
        <div className="identity-panel identity-panel--person">
          <div className="avatar-node">
            <div className="avatar-head" />
            <div className="avatar-body" />
          </div>
          <strong>Every signature comes from someone.</strong>
        </div>

        <div className="identity-panel identity-panel--doubt">
          <div className="clone-stack">
            <div className="clone clone--one" />
            <div className="clone clone--two" />
            <div className="clone clone--three" />
          </div>
          <strong>But how do you know who they really are?</strong>
        </div>

        <div className="identity-panel identity-panel--verification">
          <div className="verification-gate">
            <span>ID card</span>
            <span>Face match</span>
            <span>Approval</span>
          </div>
          <strong>Identity must be verified.</strong>
          <span>Real-world identity to digitally confirmed</span>
        </div>

        <div className="identity-panel identity-panel--certificate">
          <span className="eyebrow">X.509 Certificate</span>
          <strong>CN=Rahim Uddin</strong>
          <span>Issuer: Bangladesh Certifying Authority</span>
          <span>Valid: 08 Apr 2026 to 08 Apr 2027</span>
        </div>

        <div className="identity-panel identity-panel--keys">
          <div className="key-split">
            <div className="key-chip key-chip--private">
              <span>Private key</span>
              <strong>Kept secret</strong>
            </div>
            <div className="key-chip key-chip--public">
              <span>Public key</span>
              <strong>Shared widely</strong>
            </div>
          </div>
          <strong>A key pair is created.</strong>
        </div>
      </div>
      <div className="identity-bridge">
        <div className="identity-bridge__document">
          <span className="eyebrow">Ready</span>
          <strong>Now we know who can sign.</strong>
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

function IdentityLab() {
  const [profileIndex, setProfileIndex] = useState(0);

  const profile = IDENTITY_PROFILES[profileIndex];

  const handleGenerate = () => {
    setProfileIndex((current) => (current + 1) % IDENTITY_PROFILES.length);
  };

  return (
    <details className="deep-dive" open>
      <summary>Learn more: identity to certificate</summary>
      <div className="deep-dive-body">
        <p>
          In Bangladesh PKI-style flows, trust starts when a real person or
          organization is verified through NID, eKYC, face match, or formal
          approval, then bound to a certificate by a trusted authority.
        </p>
        <div className="info-grid">
          <div>
            <strong>Identity Inputs</strong>
            <span>NID, eKYC, organizational proof, approval checks</span>
          </div>
          <div>
            <strong>CA Role</strong>
            <span>The certificate authority binds verified identity to a public key</span>
          </div>
          <div>
            <strong>Trust Anchor</strong>
            <span>Verifiers trust the issuing chain because it leads to a known root</span>
          </div>
        </div>
        <div className="identity-lab">
          <div className="certificate-table">
            <div>
              <strong>Subject</strong>
              <span>{profile.subject}</span>
            </div>
            <div>
              <strong>Issuer</strong>
              <span>{profile.issuer}</span>
            </div>
            <div>
              <strong>Valid From</strong>
              <span>{profile.validFrom}</span>
            </div>
            <div>
              <strong>Valid To</strong>
              <span>{profile.validTo}</span>
            </div>
            <div>
              <strong>Public Key</strong>
              <span>{profile.publicKey}</span>
            </div>
          </div>
          <div className="identity-mini-demo">
            <span className="output-label">Generate identity</span>
            <strong>{profile.name}</strong>
            <p>Fake user becomes verified identity, certificate, and key pair.</p>
            <button className="action-button" type="button" onClick={handleGenerate}>
              Generate identity
            </button>
          </div>
        </div>
        <p className="identity-transition">
          We now know who can sign. But how do we ensure the document itself has not changed?
        </p>
        <a className="deep-link" href="https://cca.gov.bd" target="_blank" rel="noreferrer">
          Official Bangladesh CCA →
        </a>
      </div>
    </details>
  );
}

function DocumentScene() {
  return (
    <div className="scene-stack">
      <div className="scene-stage-labels">
        <span>Content</span>
        <span>State</span>
      </div>
      <div className="scene-layout scene-layout--column">
        <div className="pdf-sheet">
          <span className="eyebrow">PDF</span>
          <div className="pdf-lines" />
          <div className="pdf-lines short" />
          <div className="pdf-lines" />
          <div className="pdf-seal pdf-seal--ghost">Trust needed</div>
        </div>
      </div>
    </div>
  );
}

function HashingScene() {
  return (
    <div className="scene-stack">
      <div className="scene-stage-labels scene-stage-labels--hashing">
        <span>Document</span>
        <span>Tiny change</span>
        <span>Hash</span>
        <span>Different hash</span>
        <span>Next</span>
      </div>
      <div className="hashing-journey">
        <div className="hash-panel">
          <div className="pdf-sheet pdf-sheet--compact">
            <div className="pdf-lines" />
            <div className="pdf-lines short" />
            <div className="pdf-seal">Amount: 10,000</div>
          </div>
          <strong>Now let&apos;s look at the document itself.</strong>
        </div>

        <div className="hash-panel">
          <div className="pdf-sheet pdf-sheet--compact pdf-sheet--changed">
            <div className="pdf-lines" />
            <div className="pdf-lines short" />
            <div className="pdf-seal pdf-seal--danger">Amount: 100,000</div>
          </div>
          <strong>Even a tiny change can completely alter meaning.</strong>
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
          <span>We create a fingerprint of the document.</span>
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
          <span>Change one character and the fingerprint completely changes.</span>
        </div>

        <div className="hash-panel hash-panel--pipeline">
          <div className="hash-length-stack">
            <div className="hash-box hash-box--small">File A → 64 chars</div>
            <div className="hash-box hash-box--small">File B → 64 chars</div>
            <div className="hash-box hash-box--small">File C → 64 chars</div>
          </div>
          <div className="scene-arrow">→</div>
          <div className="hash-box hash-box--blue">This fingerprint gets signed</div>
        </div>
      </div>
    </div>
  );
}

function SigningScene() {
  return (
    <div className="scene-stack">
      <div className="scene-stage-labels scene-stage-labels--signing">
        <span>Identity</span>
        <span>Fingerprint</span>
        <span>Private key</span>
        <span>Signature</span>
        <span>Attached</span>
      </div>
      <div className="signing-journey">
        <div className="sign-panel">
          <div className="certificate-card">
            <span className="eyebrow">Verified identity</span>
            <strong>CN=Rahim Uddin</strong>
            <span>Certificate + public key</span>
          </div>
          <span>We now have a verified identity.</span>
        </div>

        <div className="sign-panel">
          <div className="hash-box hash-box--blue">SHA-256: 9c4e...61bf</div>
          <span>And we have the document fingerprint.</span>
        </div>

        <div className="sign-panel">
          <div className="vault-card">
            <div className="key-device key-device--private">
              <span>Private Key</span>
              <strong>HSM / Smart Card / Secure vault</strong>
            </div>
          </div>
          <span>Only the owner controls the private key.</span>
        </div>

        <div className="sign-panel">
          <div className="signing-box">
            <span className="output-label">Signing</span>
            <div className="scene-arrow scene-arrow--down">↓</div>
            <div className="signature-seal">MEUCIQDx... signature blob</div>
          </div>
          <span>The fingerprint is signed using the private key.</span>
        </div>

        <div className="sign-panel sign-panel--document">
          <div className="pdf-sheet pdf-sheet--compact">
            <div className="pdf-lines" />
            <div className="pdf-lines short" />
            <div className="pdf-seal">Signed</div>
          </div>
          <div className="proof-list">
            <span>Identity</span>
            <span>Integrity</span>
          </div>
          <span>The signature attaches to the document and proves both.</span>
        </div>
      </div>
      <div className="signing-constraint">
        <div className="hash-box hash-box--danger">Wrong key or changed file → invalid</div>
        <div className="scene-arrow">→</div>
        <div className="hash-box hash-box--blue">Now anyone can verify it</div>
      </div>
    </div>
  );
}

function PackagingScene() {
  return (
    <div className="scene-stack">
      <div className="scene-stage-labels">
        <span>Pieces</span>
        <span>Package</span>
      </div>
      <div className="package-scene">
        <div className="package-item">Document</div>
        <div className="package-item">Signature</div>
        <div className="package-item">Certificate</div>
        <div className="package-item is-wide">CMS / PKCS#7 Bundle</div>
      </div>
    </div>
  );
}

function VerificationScene() {
  return (
    <div className="scene-stack">
      <div className="scene-stage-labels scene-stage-labels--verification">
        <span>Receiver</span>
        <span>Signed file</span>
        <span>Recompute</span>
        <span>Public key</span>
        <span>Decision</span>
      </div>
      <div className="verification-journey">
        <div className="verify-panel">
          <div className="avatar-node avatar-node--receiver">
            <div className="avatar-head" />
            <div className="avatar-body" />
          </div>
          <strong>Now someone else receives the document.</strong>
        </div>

        <div className="verify-panel">
          <div className="pdf-sheet pdf-sheet--compact">
            <div className="pdf-lines" />
            <div className="pdf-lines short" />
            <div className="pdf-seal">Signed by: Rahim Uddin</div>
          </div>
          <strong>The signature is visible. But is it valid?</strong>
        </div>

        <div className="verify-panel">
          <div className="verify-grid">
            <div className="verify-card">
              <span>Recomputed hash</span>
              <strong>9c4e...61bf</strong>
            </div>
            <div className="verify-card">
              <span>Hash from signature</span>
              <strong>9c4e...61bf</strong>
            </div>
          </div>
          <strong>The system recomputes the document fingerprint.</strong>
        </div>

        <div className="verify-panel">
          <div className="certificate-card">
            <span className="eyebrow">Public key</span>
            <strong>From signer certificate</strong>
            <span>Used for verification only</span>
          </div>
          <strong>The public key is used to verify the signature.</strong>
        </div>

        <div className="verify-panel">
          <div className="verify-split">
            <div className="verify-card verify-card--valid">
              <span>Case 1</span>
              <strong>VALID</strong>
              <span>Hashes match</span>
            </div>
            <div className="verify-card verify-card--invalid">
              <span>Case 2</span>
              <strong>INVALID</strong>
              <span>Changed file or wrong key</span>
            </div>
          </div>
          <strong>If everything matches, it is valid. If anything changed, it fails.</strong>
        </div>
      </div>
      <div className="verification-outcomes">
        <div className="proof-list">
          <span>Document not changed</span>
          <span>Signed by claimed identity</span>
          <span>Cryptographically valid</span>
        </div>
        <div className="scene-arrow">→</div>
        <div className="hash-box hash-box--blue">But should you trust the certificate?</div>
      </div>
    </div>
  );
}

function TrustScene() {
  return (
    <div className="scene-stack">
      <div className="scene-stage-labels">
        <span>Chain</span>
        <span>Status</span>
      </div>
      <div className="chain-scene">
        <div className="chain-node">Signer Cert</div>
        <div className="chain-link" />
        <div className="chain-node">Issuing CA</div>
        <div className="chain-link" />
        <div className="chain-node">Root Trust</div>
        <div className="ocsp-badge">OCSP: GOOD</div>
      </div>
    </div>
  );
}

function UseCasesScene() {
  return (
    <div className="scene-stack">
      <div className="scene-stage-labels">
        <span>Crypto</span>
        <span>Workflow</span>
      </div>
      <div className="use-cases-scene">
        <div>Banking</div>
        <div>eKYC</div>
        <div>Contracts</div>
        <div>Government</div>
        <div>Procurement</div>
        <div>Remote Approval</div>
      </div>
    </div>
  );
}

function HashLab() {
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
      <summary>Try it yourself: change one character</summary>
      <div className="deep-dive-body">
        <p>
          Type text or paste a document excerpt. The hash updates instantly. A
          tiny edit creates a completely different fingerprint.
        </p>
        <div className="demo-actions">
          <button className="action-button" type="button" onClick={() => setText("Hello")}>
            Use: Hello
          </button>
          <button className="action-button action-button--ghost" type="button" onClick={() => setText(quickExample)}>
            Toggle case
          </button>
          <button
            className="action-button action-button--ghost"
            type="button"
            onClick={() => setText(INITIAL_HASH_TEXT)}
          >
            Reset document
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
            <span className="output-label">Original document</span>
            <strong>Amount: 500000 BDT</strong>
            <code>{baselineHash || "Computing..."}</code>
          </div>
          <div className="document-card">
            <span className="output-label">Tiny change</span>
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
            <span className="output-label">Changed positions</span>
            <strong>{diffCount}</strong>
          </div>
        </div>
        <div className="info-grid">
          <div>
            <strong>Deterministic</strong>
            <span>The same input always produces the same fingerprint.</span>
          </div>
          <div>
            <strong>Fixed length</strong>
            <span>SHA-256 always returns the same output size, regardless of file size.</span>
          </div>
          <div>
            <strong>Hard to collide</strong>
            <span>Two different documents should not produce the same hash in practice.</span>
          </div>
        </div>
        <p className="identity-transition">
          Original vs tiny change differs in {changedVsOriginal} positions. We now know if the
          document has changed. But how do we prove who approved it?
        </p>
      </div>
    </details>
  );
}

function SigningLab() {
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
      <summary>Try signing: fingerprint + private key</summary>
      <div className="deep-dive-body">
        <p>
          Signing does not encrypt the whole document. It applies the private key
          operation to the document fingerprint and produces a cryptographic blob.
        </p>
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
          Flow selected: <strong>{mode}</strong>. Demo signs the fingerprint string in-browser to
          illustrate the private key step.
        </p>
        <textarea
          className="code-input"
          value={text}
          onChange={(event) => setText(event.target.value)}
          spellCheck="false"
        />
        <div className="hash-output">
          <div>
            <span className="output-label">Hash</span>
            <code>{hashHex || "Computing..."}</code>
          </div>
          <div>
            <span className="output-label">Operation</span>
            <strong>Private key sign</strong>
          </div>
        </div>
        <button className="action-button" type="button" onClick={handleSign} disabled={busy}>
          {busy ? "Signing..." : "Sign this fingerprint"}
        </button>
        {signature ? (
          <div className="signature-output">
            <span className="output-label">Signature (Base64)</span>
            <code>{signature.slice(0, 144)}...</code>
            <p className="demo-note">
              Signature != readable document. It is a cryptographic blob others can verify.
            </p>
          </div>
        ) : null}
        <div className="info-grid">
          <div>
            <strong>Private key operation</strong>
            <span>Signing happens with the signer's private key, not with the public key.</span>
          </div>
          <div>
            <strong>Not full-document encryption</strong>
            <span>The system signs the hash, not the entire file byte-for-byte as ciphertext.</span>
          </div>
          <div>
            <strong>Typical algorithms</strong>
            <span>Real systems often use RSA or ECDSA, depending on policy and infrastructure.</span>
          </div>
        </div>
        <p className="identity-transition">
          The signature is created. Now anyone can check whether it is valid.
        </p>
      </div>
    </details>
  );
}

function VerificationLab() {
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
      <summary>Verify it yourself: public key check</summary>
      <div className="deep-dive-body">
        <p>
          Verification is a public-key operation. The verifier recomputes the
          document hash, checks the signature, and decides whether the signature
          is still valid.
        </p>
        <div className="demo-actions">
          <button className="action-button" type="button" onClick={signOriginal}>
            Generate original signature
          </button>
          <button
            className="action-button action-button--ghost"
            type="button"
            onClick={verifyCurrent}
            disabled={!signatureState || busy}
          >
            {busy ? "Verifying..." : "Verify current document"}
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
            <span className="output-label">Public key</span>
            <code>
              {result?.publicKey
                ? `${result.publicKey.slice(0, 88)}...`
                : signatureState
                  ? "Ready after verify"
                  : "Generate a signature first"}
            </code>
          </div>
          <div>
            <span className="output-label">Rule</span>
            <strong>Anyone can verify</strong>
          </div>
        </div>
        {result ? (
          <>
            <div className={result.verified ? "verify-result is-valid" : "verify-result is-invalid"}>
              <strong>{result.verified ? "VALID" : "INVALID"}</strong>
              <span>Original: {result.originalHash.slice(0, 16)}...</span>
              <span>Current: {result.currentHash.slice(0, 16)}...</span>
            </div>
            <div className="verify-grid">
              <div className="verify-card">
                <span>Expected hash</span>
                <strong>{result.originalHash.slice(0, 16)}...</strong>
              </div>
              <div className="verify-card">
                <span>Current hash</span>
                <strong>{result.currentHash.slice(0, 16)}...</strong>
              </div>
            </div>
          </>
        ) : null}
        <div className="info-grid">
          <div>
            <strong>Public key operation</strong>
            <span>The verifier uses the public key from the certificate, never the private key.</span>
          </div>
          <div>
            <strong>Compare hashes</strong>
            <span>Verification succeeds only when the signature check and recomputed hash both match.</span>
          </div>
          <div>
            <strong>Independent trust check</strong>
            <span>Any recipient can repeat the same process and reach the same result.</span>
          </div>
        </div>
        <p className="identity-transition">
          The signature may be valid. But should you trust the certificate itself?
        </p>
      </div>
    </details>
  );
}

function TrustLab() {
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
    <details className="deep-dive">
      <summary>Certificate + OCSP inspect করুন</summary>
      <div className="deep-dive-body">
        <div className="certificate-table">
          <div>
            <span>Subject</span>
            <strong>CN=Rima Akter, OU=Corporate Signer</strong>
          </div>
          <div>
            <span>Issuer</span>
            <strong>CN=Bangladesh Enterprise Issuing CA</strong>
          </div>
          <div>
            <span>Validity</span>
            <strong>2026-01-01 to 2027-01-01</strong>
          </div>
          <div>
            <span>Serial</span>
            <strong>74:C2:91:8F:4B</strong>
          </div>
        </div>

        <div className="chain-rail">
          <span>Signer Certificate</span>
          <span>Issuing CA</span>
          <span>Intermediate Trust</span>
          <span>Root / Trust Store</span>
        </div>

        <div className="ocsp-panel">
          <label htmlFor="ocsp-status">Simulation target</label>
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
            {checking ? "Checking revocation..." : "Run OCSP simulation"}
          </button>
          {lastStatus ? (
            <div className={`ocsp-result ocsp-result--${lastStatus.toLowerCase()}`}>
              OCSP Response: {lastStatus}
            </div>
          ) : null}
        </div>
      </div>
    </details>
  );
}

function EndToEndPlayground() {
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
          <span className="output-label">Hash</span>
          <code>{hashHex || "..."}</code>
        </div>
        <div className="demo-actions">
          <button className="action-button" type="button" onClick={generateSignature}>
            Generate signature
          </button>
          <button
            className="action-button action-button--ghost"
            type="button"
            onClick={verifySignature}
            disabled={!signature}
          >
            Verify signature
          </button>
        </div>
        <div className="stack-card">
          <span className="output-label">Signature</span>
          <code>{signature ? `${signature.slice(0, 160)}...` : "No signature yet"}</code>
        </div>
        <div className={verification === null ? "playground-status" : verification ? "playground-status is-valid" : "playground-status is-invalid"}>
          {verification === null ? "Verification pending" : verification ? "Signature valid" : "Signature invalid"}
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
