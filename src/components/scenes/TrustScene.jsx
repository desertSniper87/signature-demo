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
                        <span>{isBn ? "Issuer: Unknown" : "Issuer: Unknown"}</span>
                    </div>
                    <strong>{isBn ? "Signature valid, কিন্তু issuer-কে trust করবেন?" : "The signature is valid, but do you trust who issued it?"}</strong>
                </div>
                <div className="trust-panel">
                    <div className="certificate-card">
                        <span className="eyebrow">Certificate Authority</span>
                        <strong>{isBn ? "Trusted CA certificate issue করে" : "Trusted CA issues certificates"}</strong>
                        <span>{isBn ? "Issuer identity-র জন্য vouch করে" : "Identity is vouched for by an issuer"}</span>
                    </div>
                    <strong>{isBn ? "Certificate trusted authority issue করে।" : "Certificates are issued by trusted authorities."}</strong>
                </div>
                <div className="trust-panel">
                    <div className="chain-scene chain-scene--compact">
                        <div className="chain-node">{isBn ? "User Cert" : "User Certificate"}</div>
                        <div className="chain-link" />
                        <div className="chain-node">{isBn ? "Intermediate" : "Intermediate CA"}</div>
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
                    <strong>{isBn ? "System root authority-কে trust করে।" : "Root authorities are trusted by your system."}</strong>
                </div>
                <div className="trust-panel">
                    <div className="ocsp-panel ocsp-panel--scene">
                        <div className="chain-rail">
                            <span>{isBn ? "User" : "User"}</span>
                            <span>{isBn ? "Intermediate" : "Intermediate"}</span>
                            <span>Root</span>
                            <span>OCSP</span>
                        </div>
                        <div className="ocsp-badges">
                            <span className="ocsp-badge">{isBn ? "Chain verified" : "Chain verified"}</span>
                            <span className="ocsp-badge ocsp-badge--good">OCSP: GOOD</span>
                        </div>
                    </div>
                    <strong>{isBn ? "System chain validate করে, তারপর revocation status check করে।" : "The system validates each link and checks revocation status."}</strong>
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
