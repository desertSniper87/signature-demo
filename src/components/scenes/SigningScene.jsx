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
