import { UI_COPY, IDENTITY_PROFILES } from "../../data/content";

export function IdentityScene({ lang }) {
    const copy = UI_COPY[lang].scenes;
    const profile = IDENTITY_PROFILES[0]; // Rahim Uddin

    return (
        <div className="scene-stack">
            <div className="scene-stage-labels scene-stage-labels--identity">
                <span>{copy.identityLabels[0]}</span>
                <span>{copy.identityLabels[1]}</span>
                <span>{copy.identityLabels[2]}</span>
                <span>{copy.identityLabels[3]}</span>
                <span>{copy.identityLabels[4]}</span>
            </div>
            <div className="identity-journey">
                <div className="identity-panel identity-panel--person">
                    <div className="avatar-node">
                        <div className="avatar-head" />
                        <div className="avatar-body" />
                    </div>
                    <strong>{copy.identityText[0]}</strong>
                </div>

                <div className="identity-panel identity-panel--doubt">
                    <div className="clone-stack">
                        <div className="clone clone--one" />
                        <div className="clone clone--two" />
                        <div className="clone clone--three" />
                    </div>
                    <strong>{copy.identityText[1]}</strong>
                </div>

                <div className="identity-panel identity-panel--verification">
                    <div className="verification-gate">
                        <span>ID card</span>
                        <span>Face match</span>
                        <span>Approval</span>
                    </div>
                    <strong>{copy.identityText[2]}</strong>
                    <span>{copy.identityText[3]}</span>
                </div>

                <div className="identity-panel identity-panel--certificate">
                    <span className="eyebrow">X.509 Certificate</span>
                    <strong>{profile.subject.split(", ")[0]}</strong>
                    <span>Issuer: {profile.issuer}</span>
                    <span>Valid: {profile.validFrom} to {profile.validTo}</span>
                </div>

                <div className="identity-panel identity-panel--keys">
                    <div className="key-split">
                        <div className="key-chip key-chip--private">
                            <span>Private key</span>
                            <strong>{copy.identityText[4]}</strong>
                        </div>
                        <div className="key-chip key-chip--public">
                            <span>Public key</span>
                            <strong>{copy.identityText[5]}</strong>
                        </div>
                    </div>
                    <strong>{copy.identityText[6]}</strong>
                </div>
            </div>
            <div className="identity-bridge">
                <div className="identity-bridge__document">
                    <span className="eyebrow">Ready</span>
                    <strong>{copy.identityText[7]}</strong>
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
