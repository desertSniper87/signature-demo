export function Scene({ step, lang }) {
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

export function IdentityScene({ lang }) {
  const isBn = lang === "bn";

  return (
    <div className="scene-stack">
      <div className="scene-stage-labels scene-stage-labels--identity">
        <span>Signer</span>
        <span>{isBn ? "সন্দেহ" : "Doubt"}</span>
        <span>{isBn ? "যাচাই" : "Verification"}</span>
        <span>Certificate</span>
        <span>Keys</span>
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
            <span>ID card</span>
            <span>Face match</span>
            <span>Approval</span>
          </div>
          <strong>{isBn ? "Identity অবশ্যই verify হতে হবে।" : "Identity must be verified."}</strong>
          <span>{isBn ? "বাস্তব identity থেকে digitally confirmed অবস্থা" : "Real-world identity to digitally confirmed"}</span>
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
              <strong>{isBn ? "গোপন রাখা হয়" : "Kept secret"}</strong>
            </div>
            <div className="key-chip key-chip--public">
              <span>Public key</span>
              <strong>{isBn ? "সবার সাথে ভাগ করা যায়" : "Shared widely"}</strong>
            </div>
          </div>
          <strong>{isBn ? "একটি key pair তৈরি হয়।" : "A key pair is created."}</strong>
        </div>
      </div>
      <div className="identity-bridge">
        <div className="identity-bridge__document">
          <span className="eyebrow">Ready</span>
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

export function DocumentScene({ lang }) {
  const isBn = lang === "bn";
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
          <div className="pdf-seal pdf-seal--ghost">{isBn ? "Trust প্রয়োজন" : "Trust needed"}</div>
        </div>
      </div>
    </div>
  );
}

export function HashingScene({ lang }) {
  const isBn = lang === "bn";
  return (
    <div className="scene-stack">
      <div className="scene-stage-labels scene-stage-labels--hashing">
        <span>Document</span>
        <span>{isBn ? "ছোট পরিবর্তন" : "Tiny change"}</span>
        <span>Hash</span>
        <span>{isBn ? "ভিন্ন hash" : "Different hash"}</span>
        <span>{isBn ? "পরের ধাপ" : "Next"}</span>
      </div>
      <div className="hashing-journey">
        <div className="hash-panel">
          <div className="pdf-sheet pdf-sheet--compact">
            <div className="pdf-lines" />
            <div className="pdf-lines short" />
            <div className="pdf-seal">Amount: 500,000</div>
          </div>
          <span className="analogy-pill">{isBn ? "Digital Wax Seal" : "Digital Wax Seal"}</span>
          <strong>{isBn ? "এবার document-টিকেই দেখা যাক।" : "Now let&apos;s look at the document itself."}</strong>
        </div>
        <div className="hash-panel">
          <div className="pdf-sheet pdf-sheet--compact pdf-sheet--changed">
            <div className="pdf-lines" />
            <div className="pdf-lines short" />
            <div className="pdf-seal pdf-seal--danger">Amount: 900,000</div>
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
            <div className="hash-box hash-box--small">File A → 64 chars</div>
            <div className="hash-box hash-box--small">File B → 64 chars</div>
            <div className="hash-box hash-box--small">File C → 64 chars</div>
          </div>
          <div className="scene-arrow">→</div>
          <div className="hash-box hash-box--blue">{isBn ? "এই fingerprint-ই sign করা হয়" : "This fingerprint gets signed"}</div>
        </div>
      </div>
    </div>
  );
}

export function SigningScene({ lang }) {
  const isBn = lang === "bn";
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
            <span className="eyebrow">{isBn ? "অনুমোদনকারীর পরিচয়" : "Approver identity"}</span>
            <strong>CN=Ayesha Khan</strong>
            <span>{isBn ? "Manager certificate + public key" : "Manager certificate + public key"}</span>
          </div>
          <span>{isBn ? "এখন approver-এর verified identity উপস্থিত।" : "We now have the approver's verified identity."}</span>
        </div>
        <div className="sign-panel">
          <div className="hash-box hash-box--blue">SHA-256: 9c4e...61bf</div>
          <span>{isBn ? "এবং document fingerprint-ও আছে।" : "And we have the document fingerprint."}</span>
        </div>
        <div className="sign-panel">
          <div className="vault-card">
            <div className="key-device key-device--private">
              <span>Private Key</span>
              <strong>HSM / Smart Card / Secure vault</strong>
            </div>
          </div>
          <span className="analogy-pill">{isBn ? "Personal Stamp & Vault" : "Personal Stamp & Vault"}</span>
          <span>{isBn ? "শুধু owner-ই private key নিয়ন্ত্রণ করে।" : "Only the owner controls the private key."}</span>
        </div>
        <div className="sign-panel">
          <div className="signing-box">
            <span className="output-label">Signing</span>
            <div className="scene-arrow scene-arrow--down">↓</div>
            <div className="signature-seal">MEUCIQDx... signature blob</div>
          </div>
          <span>{isBn ? "Fingerprint private key দিয়ে sign করা হয়।" : "The fingerprint is signed using the private key."}</span>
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

export function PackagingScene({ lang }) {
  const isBn = lang === "bn";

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
      <div className="signing-constraint">
        <span className="analogy-pill">Digital Envelope</span>
        <div className="hash-box hash-box--blue">
          {isBn ? "Proof file-এর সাথে safe bundle হয়ে travel করে" : "Proof travels with the file inside one safe bundle"}
        </div>
      </div>
    </div>
  );
}

export function VerificationScene({ lang }) {
  const isBn = lang === "bn";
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
          <strong>{isBn ? "এখন document-টি আরেকজন receiver-এর কাছে যায়।" : "Now someone else receives the document."}</strong>
        </div>
        <div className="verify-panel">
          <div className="pdf-sheet pdf-sheet--compact">
            <div className="pdf-lines" />
            <div className="pdf-lines short" />
            <div className="pdf-seal">Signed by: Ayesha Khan</div>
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
            <span className="eyebrow">Public key</span>
            <strong>{isBn ? "Signer certificate থেকে" : "From signer certificate"}</strong>
            <span>{isBn ? "শুধু verification-এর জন্য ব্যবহৃত" : "Used for verification only"}</span>
          </div>
          <strong>{isBn ? "Signature verify করতে public key ব্যবহার করা হয়।" : "The public key is used to verify the signature."}</strong>
        </div>
        <div className="verify-panel">
          <div className="verify-split">
            <div className="verify-card verify-card--valid">
              <span>Case 1</span>
              <strong>VALID</strong>
              <span>{isBn ? "Hash মিলে গেছে" : "Hashes match"}</span>
            </div>
            <div className="verify-card verify-card--invalid">
              <span>Case 2</span>
              <strong>INVALID</strong>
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
          <span>Cryptographically valid</span>
        </div>
        <div className="scene-arrow">→</div>
        <div className="hash-box hash-box--blue">{isBn ? "কিন্তু certificate-টিকে কি trust করবেন?" : "But should you trust the certificate?"}</div>
      </div>
    </div>
  );
}

export function TrustScene({ lang }) {
  const isBn = lang === "bn";
  return (
    <div className="scene-stack">
      <div className="scene-stage-labels scene-stage-labels--trust">
        <span>{isBn ? "সন্দেহ" : "Doubt"}</span>
        <span>CA</span>
        <span>Chain</span>
        <span>Root</span>
        <span>Status</span>
      </div>
      <div className="trust-journey">
        <div className="trust-panel">
          <div className="verify-card verify-card--invalid">
            <span>Signature</span>
            <strong>VALID</strong>
            <span>Issuer: Unknown</span>
          </div>
          <strong>{isBn ? "Signature valid, কিন্তু issuer-কে কি trust করবেন?" : "The signature is valid, but do you trust who issued it?"}</strong>
        </div>
        <div className="trust-panel">
          <div className="certificate-card">
            <span className="eyebrow">Certificate Authority</span>
            <strong>{isBn ? "Trusted CA certificate issue করে" : "Trusted CA issues certificates"}</strong>
            <span>{isBn ? "একজন issuer identity-র জন্য vouch করে" : "Identity is vouched for by an issuer"}</span>
          </div>
          <strong>{isBn ? "Certificate trusted authority-রা issue করে।" : "Certificates are issued by trusted authorities."}</strong>
        </div>
        <div className="trust-panel">
          <div className="chain-scene chain-scene--compact">
            <div className="chain-node">User Certificate</div>
            <div className="chain-link" />
            <div className="chain-node">Intermediate CA</div>
            <div className="chain-link" />
            <div className="chain-node">Root CA</div>
          </div>
          <strong>{isBn ? "Trust chain আকারে তৈরি হয়।" : "Trust is built as a chain."}</strong>
        </div>
        <div className="trust-panel">
          <div className="root-anchor">
            <div className="chain-node">Bangladesh CCA Root</div>
            <div className="trust-store-list">
              <span>OS trust store</span>
              <span>Browser trust store</span>
              <span>System policy</span>
            </div>
          </div>
          <span className="analogy-pill">{isBn ? "Passport Hierarchy" : "Passport Hierarchy"}</span>
          <strong>{isBn ? "Root authority-কে আপনার system trust করে।" : "Root authorities are trusted by your system."}</strong>
        </div>
        <div className="trust-panel">
          <div className="ocsp-panel ocsp-panel--scene">
            <div className="chain-rail">
              <span>User</span>
              <span>Intermediate</span>
              <span>Root</span>
              <span>OCSP</span>
            </div>
            <div className="ocsp-badges">
              <span className="ocsp-badge">Chain verified</span>
              <span className="ocsp-badge ocsp-badge--good">OCSP: GOOD</span>
            </div>
          </div>
          <strong>{isBn ? "System chain-এর প্রতিটি link validate করে এবং revocation status check করে।" : "The system validates each link and checks revocation status."}</strong>
        </div>
      </div>
      <div className="trust-final">
        <div className="proof-list">
          <span>Identity</span>
          <span>Integrity</span>
          <span>Signature</span>
          <span>Chain</span>
          <span>Revocation</span>
        </div>
        <div className="scene-arrow">→</div>
        <div className="hash-box hash-box--blue">{isBn ? "এখন document-টি সত্যিকারের trusted" : "Now the document is truly trusted"}</div>
      </div>
    </div>
  );
}

export function UseCasesScene({ lang }) {
  const isBn = lang === "bn";

  return (
    <div className="scene-stack">
      <div className="scene-stage-labels">
        <span>Crypto</span>
        <span>Workflow</span>
      </div>
      <div className="use-cases-scene">
        <div>{isBn ? "Bank eKYC" : "Bank eKYC"}</div>
        <div>e-GP</div>
        <div>Contracts</div>
        <div>Khatian</div>
        <div>{isBn ? "সরকারি অনুমোদন" : "Gov approvals"}</div>
        <div>{isBn ? "Remote approval" : "Remote approval"}</div>
      </div>
    </div>
  );
}
