import { useState } from "react";
import { IDENTITY_PROFILES } from "../../data/content";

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
