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
