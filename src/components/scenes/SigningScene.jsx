import { UI_COPY, IDENTITY_PROFILES } from "../../data/content";

export function SigningScene({ lang }) {
    const copy = UI_COPY[lang].scenes;
    const profile = IDENTITY_PROFILES[1]; // Ayesha Khan

    return (
        <div className="scene-stack">
            <div className="scene-stage-labels scene-stage-labels--signing">
                <span>{copy.signingLabels[0]}</span>
                <span>{copy.signingLabels[1]}</span>
                <span>{copy.signingLabels[2]}</span>
                <span>{copy.signingLabels[3]}</span>
                <span>{copy.signingLabels[4]}</span>
            </div>
            <div className="signing-journey">
                <div className="sign-panel">
                    <div className="certificate-card">
                        <span className="eyebrow">{copy.signingText[0]}</span>
                        <strong>{profile.subject.split(", ")[0]}</strong>
                        <span>{copy.signingText[1]}</span>
                    </div>
                    <span>{copy.signingText[2]}</span>
                </div>
                <div className="sign-panel">
                    <div className="hash-box hash-box--blue">SHA-256: 9c4e...61bf</div>
                    <span>{copy.signingText[3]}</span>
                </div>
                <div className="sign-panel">
                    <div className="vault-card">
                        <div className="key-device key-device--private">
                            <span>Private Key</span>
                            <strong>HSM / Smart Card / Secure vault</strong>
                        </div>
                    </div>
                    <span className="analogy-pill">{copy.signingText[4]}</span>
                    <span>{copy.signingText[5]}</span>
                </div>
                <div className="sign-panel">
                    <div className="signing-box">
                        <span className="output-label">Signing</span>
                        <div className="scene-arrow scene-arrow--down">↓</div>
                        <div className="signature-seal">MEUCIQDx... signature blob</div>
                    </div>
                    <span>{copy.signingText[6]}</span>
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
                    <span>{copy.signingText[7]}</span>
                </div>
            </div>
            <div className="signing-constraint">
                <div className="hash-box hash-box--danger">{copy.signingText[8]}</div>
                <div className="scene-arrow">→</div>
                <div className="hash-box hash-box--blue">{copy.signingText[9]}</div>
            </div>
        </div>
    );
}
