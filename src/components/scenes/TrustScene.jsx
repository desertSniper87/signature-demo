import { UI_COPY } from "../../data/content";

export function TrustScene({ lang }) {
    const copy = UI_COPY[lang].scenes;
    return (
        <div className="scene-stack">
            <div className="scene-stage-labels scene-stage-labels--trust">
                <span>{copy.trustLabels[0]}</span>
                <span>{copy.trustLabels[1]}</span>
                <span>{copy.trustLabels[2]}</span>
                <span>{copy.trustLabels[3]}</span>
                <span>{copy.trustLabels[4]}</span>
            </div>
            <div className="trust-journey">
                <div className="trust-panel">
                    <div className="verify-card verify-card--invalid">
                        <span>Signature</span>
                        <strong>VALID</strong>
                        <span>{copy.trustText[0]}</span>
                    </div>
                    <strong>{copy.trustText[1]}</strong>
                </div>
                <div className="trust-panel">
                    <div className="certificate-card">
                        <span className="eyebrow">Certificate Authority</span>
                        <strong>{copy.trustText[2]}</strong>
                        <span>{copy.trustText[3]}</span>
                    </div>
                    <strong>{copy.trustText[4]}</strong>
                </div>
                <div className="trust-panel">
                    <div className="chain-scene chain-scene--compact">
                        <div className="chain-node">{copy.trustText[5]}</div>
                        <div className="chain-link" />
                        <div className="chain-node">{copy.trustText[6]}</div>
                        <div className="chain-link" />
                        <div className="chain-node">Root CA</div>
                    </div>
                    <strong>{copy.trustText[7]}</strong>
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
                    <span className="analogy-pill">{copy.trustText[8]}</span>
                    <strong>{copy.trustText[9]}</strong>
                </div>
                <div className="trust-panel">
                    <div className="ocsp-panel ocsp-panel--scene">
                        <div className="chain-rail">
                            <span>{copy.trustText[10]}</span>
                            <span>{copy.trustText[11]}</span>
                            <span>Root</span>
                            <span>OCSP</span>
                        </div>
                        <div className="ocsp-badges">
                            <span className="ocsp-badge">{copy.trustText[12]}</span>
                            <span className="ocsp-badge ocsp-badge--good">OCSP: GOOD</span>
                        </div>
                    </div>
                    <strong>{copy.trustText[13]}</strong>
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
                <div className="hash-box hash-box--blue">{copy.trustText[14]}</div>
            </div>
        </div>
    );
}
