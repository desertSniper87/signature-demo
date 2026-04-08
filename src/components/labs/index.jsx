import { useEffect, useState } from "react";

import {
  IDENTITY_PROFILES,
  INITIAL_HASH_CHANGED_TEXT,
  INITIAL_HASH_TEXT,
  VERIFY_SOURCE_TEXT,
} from "../../data/content";
import { countDiff, digestText, encoder, fromBase64, toBase64 } from "../../utils/crypto";

export function IdentityLab({ lang }) {
  const isBn = lang === "bn";
  const [profileIndex, setProfileIndex] = useState(0);
  const profile = IDENTITY_PROFILES[profileIndex];

  return (
    <details className="deep-dive" open>
      <summary>{isBn ? "আরও জানুন: identity থেকে certificate" : "Learn more: identity to certificate"}</summary>
      <div className="deep-dive-body">
        <p>{isBn ? "Bangladesh PKI-style flow-এ trust শুরু হয় যখন বাস্তব মানুষ বা organization-কে NID, eKYC, face match, বা formal approval-এর মাধ্যমে verify করে trusted authority certificate-এ bind করে।" : "In Bangladesh PKI-style flows, trust starts when a real person or organization is verified through NID, eKYC, face match, or formal approval, then bound to a certificate by a trusted authority."}</p>
        <div className="info-grid">
          <div>
            <strong>Identity Inputs</strong>
            <span>NID, eKYC, organizational proof, approval checks</span>
          </div>
          <div>
            <strong>CA Role</strong>
            <span>{isBn ? "Certificate authority verified identity-কে public key-এর সাথে bind করে" : "The certificate authority binds verified identity to a public key"}</span>
          </div>
          <div>
            <strong>Trust Anchor</strong>
            <span>{isBn ? "Verifier issuing chain-কে trust করে কারণ এটি একটি পরিচিত root-এ গিয়ে পৌঁছায়" : "Verifiers trust the issuing chain because it leads to a known root"}</span>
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
            <p>{isBn ? "একটি fake user verify হয়ে identity, certificate, আর key pair-এ পরিণত হয়।" : "Fake user becomes verified identity, certificate, and key pair."}</p>
            <button
              className="action-button"
              type="button"
              onClick={() => setProfileIndex((current) => (current + 1) % IDENTITY_PROFILES.length)}
            >
              {isBn ? "Identity তৈরি করুন" : "Generate identity"}
            </button>
          </div>
        </div>
        <p className="identity-transition">{isBn ? "এখন আমরা জানি কে sign করতে পারে। কিন্তু document নিজেই বদলায়নি, তা কীভাবে নিশ্চিত হব?" : "We now know who can sign. But how do we ensure the document itself has not changed?"}</p>
        <a className="deep-link" href="https://cca.gov.bd" target="_blank" rel="noreferrer">
          Official Bangladesh CCA →
        </a>
      </div>
    </details>
  );
}

export function HashLab({ lang }) {
  const isBn = lang === "bn";
  const [text, setText] = useState(INITIAL_HASH_TEXT);
  const [hashHex, setHashHex] = useState("");
  const [baselineHash, setBaselineHash] = useState("");
  const [changedHash, setChangedHash] = useState("");

  useEffect(() => {
    let active = true;
    digestText(INITIAL_HASH_TEXT).then((value) => active && setBaselineHash(value));
    digestText(text).then((value) => active && setHashHex(value));
    digestText(INITIAL_HASH_CHANGED_TEXT).then((value) => active && setChangedHash(value));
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
            Use: Hello
          </button>
          <button className="action-button action-button--ghost" type="button" onClick={() => setText(quickExample)}>
            {isBn ? "Case বদলান" : "Toggle case"}
          </button>
          <button className="action-button action-button--ghost" type="button" onClick={() => setText(INITIAL_HASH_TEXT)}>
            {isBn ? "Document reset" : "Reset document"}
          </button>
        </div>
        <textarea className="code-input" value={text} onChange={(event) => setText(event.target.value)} spellCheck="false" />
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
            <strong>Deterministic</strong>
            <span>{isBn ? "একই input সবসময় একই fingerprint তৈরি করে।" : "The same input always produces the same fingerprint."}</span>
          </div>
          <div>
            <strong>Fixed length</strong>
            <span>{isBn ? "File size যাই হোক, SHA-256 সবসময় একই output size দেয়।" : "SHA-256 always returns the same output size, regardless of file size."}</span>
          </div>
          <div>
            <strong>Hard to collide</strong>
            <span>{isBn ? "বাস্তবে দুইটি আলাদা document-এর একই hash হওয়ার কথা নয়।" : "Two different documents should not produce the same hash in practice."}</span>
          </div>
        </div>
        <div className="attack-note">
          <strong>{isBn ? "What if?" : "What if?"}</strong>
          <p>
            {isBn
              ? "যদি attacker loan amount 500,000 থেকে 900,000 করে দেয়, hash সঙ্গে সঙ্গে বদলে যাবে এবং digital wax seal ভেঙে যাবে।"
              : "If an attacker changes the loan amount from 500,000 to 900,000, the hash changes instantly and the digital wax seal breaks."}
          </p>
        </div>
        <p className="identity-transition">{isBn ? `Original আর tiny change ${changedVsOriginal} position-এ ভিন্ন। এখন আমরা জানি document বদলেছে কি না। কিন্তু approve করেছিল কে?` : `Original vs tiny change differs in ${changedVsOriginal} positions. We now know if the document has changed. But how do we prove who approved it?`}</p>
      </div>
    </details>
  );
}

export function SigningLab({ lang }) {
  const isBn = lang === "bn";
  const [mode, setMode] = useState("HSM");
  const [signature, setSignature] = useState("");
  const [previousSignature, setPreviousSignature] = useState("");
  const [hashHex, setHashHex] = useState("");
  const [busy, setBusy] = useState(false);
  const [text, setText] = useState(INITIAL_HASH_TEXT);

  useEffect(() => {
    let active = true;
    digestText(text).then((value) => active && setHashHex(value));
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
      setPreviousSignature((current) => (signature ? signature : current));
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
            <button key={item} type="button" className={mode === item ? "chip is-active" : "chip"} onClick={() => setMode(item)}>
              {item}
            </button>
          ))}
        </div>
        <p className="demo-note">
          {isBn ? (
            <>
              Selected flow: <strong>{mode}</strong>. Demo browser-এর ভিতরে fingerprint string sign করে private key step দেখায়।
            </>
          ) : (
            <>
              Flow selected: <strong>{mode}</strong>. Demo signs the fingerprint string in-browser to illustrate the private key step.
            </>
          )}
        </p>
        <textarea className="code-input" value={text} onChange={(event) => setText(event.target.value)} spellCheck="false" />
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
          {busy ? "Signing..." : isBn ? "এই fingerprint sign করুন" : "Sign this fingerprint"}
        </button>
        {signature ? (
          <div className="signature-output">
            <span className="output-label">Signature (Base64)</span>
            <code>{signature.slice(0, 144)}...</code>
            <p className="demo-note">
              {isBn ? "Signature readable document নয়। এটি এমন একটি cryptographic blob যা অন্যরা verify করতে পারে।" : "Signature != readable document. It is a cryptographic blob others can verify."}
            </p>
          </div>
        ) : null}
        {previousSignature && signature ? (
          <div className="signature-compare">
            <div className="document-card">
              <span className="output-label">{isBn ? "Previous signature" : "Previous signature"}</span>
              <code>{previousSignature.slice(0, 88)}...</code>
            </div>
            <div className="document-card">
              <span className="output-label">{isBn ? "New signature" : "New signature"}</span>
              <code>{signature.slice(0, 88)}...</code>
            </div>
            <p className="identity-transition">
              {isBn
                ? "একই document হলেও নতুন key দিয়ে sign করলে signature বদলে যায়।"
                : "The same document signed with a different key produces a different signature."}
            </p>
          </div>
        ) : null}
        <div className="info-grid">
          <div>
            <strong>Private key operation</strong>
            <span>{isBn ? "Signing signer-এর private key দিয়েই হয়, public key দিয়ে নয়।" : "Signing happens with the signer's private key, not with the public key."}</span>
          </div>
          <div>
            <strong>{isBn ? "পুরো document encryption নয়" : "Not full-document encryption"}</strong>
            <span>{isBn ? "System পুরো file ciphertext বানায় না, hash-টিকেই sign করে।" : "The system signs the hash, not the entire file byte-for-byte as ciphertext."}</span>
          </div>
          <div>
            <strong>Typical algorithms</strong>
            <span>{isBn ? "বাস্তব system-এ policy আর infrastructure অনুযায়ী RSA বা ECDSA ব্যবহৃত হয়।" : "Real systems often use RSA or ECDSA, depending on policy and infrastructure."}</span>
          </div>
        </div>
        <div className="attack-note">
          <strong>{isBn ? "What if?" : "What if?"}</strong>
          <p>
            {isBn
              ? "যদি কেউ Rahim-এর private key পেয়ে যায়, PIN, HSM, device protection, আর revocation-ই ক্ষতি থামানোর শেষ লাইন।"
              : "If someone gets Rahim's private key, PINs, HSMs, device controls, and revocation become the last line of defense."}
          </p>
        </div>
        <p className="identity-transition">{isBn ? "Signature তৈরি হয়েছে। এখন যে কেউ দেখে নিতে পারে এটি valid কি না।" : "The signature is created. Now anyone can check whether it is valid."}</p>
      </div>
    </details>
  );
}

export function VerificationLab({ lang }) {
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
      setResult({ verified, currentHash, originalHash, publicKey: toBase64(publicKey) });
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
            onClick={() => {
              setDocText("Board Resolution\nApproved by: Ayesha Khan\nDate: 09 Apr 2026");
              setResult(null);
            }}
          >
            {isBn ? "Document tamper করুন" : "Tamper the document"}
          </button>
          <button
            className="action-button action-button--ghost"
            type="button"
            onClick={() => {
              setDocText(VERIFY_SOURCE_TEXT);
              setResult(null);
            }}
          >
            {isBn ? "Restore original" : "Restore original"}
          </button>
          <button className="action-button action-button--ghost" type="button" onClick={verifyCurrent} disabled={!signatureState || busy}>
            {busy ? "Verifying..." : isBn ? "বর্তমান document verify করুন" : "Verify current document"}
          </button>
        </div>
        <textarea className="code-input" value={docText} onChange={(event) => setDocText(event.target.value)} spellCheck="false" />
        <div className="hash-output">
          <div>
            <span className="output-label">Public key</span>
            <code>
              {result?.publicKey
                ? `${result.publicKey.slice(0, 88)}...`
                : signatureState
                  ? isBn
                    ? "Verify-এর পর দেখা যাবে"
                    : "Ready after verify"
                  : isBn
                    ? "আগে signature তৈরি করুন"
                    : "Generate a signature first"}
            </code>
          </div>
          <div>
            <span className="output-label">Rule</span>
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
            <strong>Public key operation</strong>
            <span>{isBn ? "Verifier certificate-এর public key ব্যবহার করে, private key কখনো নয়।" : "The verifier uses the public key from the certificate, never the private key."}</span>
          </div>
          <div>
            <strong>{isBn ? "Hash তুলনা" : "Compare hashes"}</strong>
            <span>{isBn ? "Signature check আর recomputed hash দুটোই মিললে তবেই verification সফল হয়।" : "Verification succeeds only when the signature check and recomputed hash both match."}</span>
          </div>
          <div>
            <strong>Independent trust check</strong>
            <span>{isBn ? "যে কোনো recipient একই process repeat করে একই result পেতে পারে।" : "Any recipient can repeat the same process and reach the same result."}</span>
          </div>
        </div>
        <p className="identity-transition">{isBn ? "Signature valid হতে পারে। কিন্তু certificate-টিকেও কি trust করবেন?" : "The signature may be valid. But should you trust the certificate itself?"}</p>
      </div>
    </details>
  );
}

export function TrustLab({ lang }) {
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
          <span>User Cert</span>
          <span>Intermediate CA</span>
          <span>Root CA</span>
          <span>Trusted System</span>
        </div>
        <div className="info-grid">
          <div>
            <strong>Trust store</strong>
            <span>{isBn ? "Operating system আর browser trusted root certificate নিয়ে আসে।" : "Operating systems and browsers ship with trusted root certificates."}</span>
          </div>
          <div>
            <strong>Chain validation</strong>
            <span>{isBn ? "প্রতিটি certificate পরের issuer-এর সাথে check হয় যতক্ষণ না root anchor-এ পৌঁছায়।" : "Each certificate is checked against the next issuer until the root anchor is reached."}</span>
          </div>
          <div>
            <strong>OCSP vs CRL</strong>
            <span>{isBn ? "OCSP live status জিজ্ঞেস করে। CRL সময় সময় revocation list বিতরণ করে।" : "OCSP asks for live status. CRL distributes revocation lists periodically."}</span>
          </div>
        </div>
        <div className="attack-note">
          <strong>{isBn ? "What if?" : "What if?"}</strong>
          <p>
            {isBn
              ? "Certificate expire হলে বা revoke হলে chain trust আর timestamp policy decide করে পুরনো signature টিকবে কি না।"
              : "If the certificate expires or gets revoked, chain validation and timestamp policy decide whether an older signature still stands."}
          </p>
        </div>
        <div className="ocsp-panel">
          <label htmlFor="ocsp-status">{isBn ? "Simulation target" : "Simulation target"}</label>
          <select id="ocsp-status" value={status} onChange={(event) => setStatus(event.target.value)}>
            <option value="GOOD">GOOD</option>
            <option value="REVOKED">REVOKED</option>
            <option value="UNKNOWN">UNKNOWN</option>
          </select>
          <button className="action-button" type="button" onClick={runCheck} disabled={checking}>
            {checking ? (isBn ? "Revocation check হচ্ছে..." : "Checking revocation...") : isBn ? "OCSP simulation চালান" : "Run OCSP simulation"}
          </button>
          {lastStatus ? (
            <div className={`ocsp-result ocsp-result--${lastStatus.toLowerCase()}`}>
              OCSP Response: {lastStatus}
            </div>
          ) : null}
        </div>
        <p className="identity-transition">{isBn ? "Trust একটি single step নয়। এটি একটি system: identity, hashing, signing, verification, chain validation, আর status check একসাথে কাজ করে।" : "Trust is not a single step. It is a system: identity, hashing, signing, verification, chain validation, and status checks working together."}</p>
      </div>
    </details>
  );
}

export function EndToEndPlayground({ copy }) {
  const [text, setText] = useState("Contract ID: 8734\nSigner: Tania Islam\nAmount: 220000 BDT");
  const [hashHex, setHashHex] = useState("");
  const [signature, setSignature] = useState("");
  const [verification, setVerification] = useState(null);
  const [keyPair, setKeyPair] = useState(null);

  useEffect(() => {
    let active = true;
    digestText(text).then((value) => active && setHashHex(value));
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
      <textarea className="code-input code-input--large" value={text} onChange={(event) => setText(event.target.value)} spellCheck="false" />
      <div className="playground-output">
        <div className="stack-card">
          <span className="output-label">{copy.endToEndOutput.hash}</span>
          <code>{hashHex || "..."}</code>
        </div>
        <div className="demo-actions">
          <button className="action-button" type="button" onClick={generateSignature}>
            {copy.endToEndButtons.sign}
          </button>
          <button className="action-button action-button--ghost" type="button" onClick={verifySignature} disabled={!signature}>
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
