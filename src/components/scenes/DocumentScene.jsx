export function DocumentScene({ lang }) {
    const isBn = lang === "bn";
    return (
        <div className="scene-stack">
            <div className="scene-stage-labels">
                <span>Content</span>
                <span>State</span>
            </div>
            <div className="scene-layout scene-layout--column">
                <div className="pdf-sheet">
                    <span className="eyebrow">PDF</span>
                    <div className="pdf-lines" />
                    <div className="pdf-lines short" />
                    <div className="pdf-lines" />
                    <div className="pdf-seal pdf-seal--ghost">{isBn ? "Trust প্রয়োজন" : "Trust needed"}</div>
                </div>
            </div>
        </div>
    );
}
