export function UseCasesScene({ lang }) {
    const isBn = lang === "bn";

    return (
        <div className="scene-stack">
            <div className="scene-stage-labels">
                <span>Crypto</span>
                <span>Workflow</span>
            </div>
            <div className="use-cases-scene">
                <div>{isBn ? "Bank eKYC" : "Bank eKYC"}</div>
                <div>e-GP</div>
                <div>Contracts</div>
                <div>Khatian</div>
                <div>{isBn ? "সরকারি অনুমোদন" : "Gov approvals"}</div>
                <div>{isBn ? "Remote approval" : "Remote approval"}</div>
            </div>
        </div>
    );
}
