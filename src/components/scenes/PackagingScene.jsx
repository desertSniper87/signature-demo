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
