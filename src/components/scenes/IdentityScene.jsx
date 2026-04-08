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
