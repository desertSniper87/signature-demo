import { useEffect, useRef } from "react";
import gsap from "gsap";

export function HashingScene({ lang }) {
    const isBn = lang === "bn";
    const containerRef = useRef(null);

    useEffect(() => {
        const ctx = gsap.context(() => {
            gsap.to(".bit-cloud span", {
                y: "random(-8, 8)",
                opacity: "random(0.5, 1)",
                duration: 0.15,
                stagger: {
                    each: 0.05,
                    from: "random",
                },
                yoyo: true,
                repeat: -1,
                repeatDelay: 1.5,
            });
        }, containerRef);
        return () => ctx.revert();
    }, []);

    return (
        <div className="scene-stack" ref={containerRef}>
            <div className="scene-stage-labels scene-stage-labels--hashing">
                <span>Document</span>
                <span>{isBn ? "ছোট পরিবর্তন" : "Tiny change"}</span>
                <span>Hash</span>
                <span>{isBn ? "ভিন্ন hash" : "Different hash"}</span>
                <span>{isBn ? "পরের ধাপ" : "Next"}</span>
            </div>
            <div className="hashing-journey">
                <div className="hash-panel">
                    <div className="pdf-sheet pdf-sheet--compact">
                        <div className="pdf-lines" />
                        <div className="pdf-lines short" />
                        <div className="pdf-seal">Amount: 500,000</div>
                    </div>
                    <span className="analogy-pill">{isBn ? "Digital Wax Seal" : "Digital Wax Seal"}</span>
                    <strong>{isBn ? "এবার document-টিকেই দেখা যাক।" : "Now let's look at the document itself."}</strong>
                </div>
                <div className="hash-panel">
                    <div className="pdf-sheet pdf-sheet--compact pdf-sheet--changed">
                        <div className="pdf-lines" />
                        <div className="pdf-lines short" />
                        <div className="pdf-seal pdf-seal--danger">Amount: 900,000</div>
                    </div>
                    <strong>{isBn ? "একটি ছোট পরিবর্তনও পুরো অর্থ বদলে দিতে পারে।" : "Even a tiny change can completely alter meaning."}</strong>
                </div>
                <div className="hash-panel">
                    <div className="bit-cloud">
                        <span>0</span>
                        <span>1</span>
                        <span>0</span>
                        <span>1</span>
                        <span>1</span>
                        <span>0</span>
                        <span>1</span>
                    </div>
                    <div className="hash-box">SHA-256: 9c4e...61bf</div>
                    <span>{isBn ? "আমরা document-এর একটি fingerprint তৈরি করি।" : "We create a fingerprint of the document."}</span>
                </div>
                <div className="hash-panel">
                    <div className="bit-cloud bit-cloud--muted">
                        <span>1</span>
                        <span>1</span>
                        <span>0</span>
                        <span>0</span>
                        <span>1</span>
                        <span>1</span>
                        <span>1</span>
                    </div>
                    <div className="hash-box hash-box--danger">SHA-256: e1aa...7d2c</div>
                    <span>{isBn ? "একটি character বদলালেই fingerprint সম্পূর্ণ বদলে যায়।" : "Change one character and the fingerprint completely changes."}</span>
                </div>
                <div className="hash-panel hash-panel--pipeline">
                    <div className="hash-length-stack">
                        <div className="hash-box hash-box--small">File A → 64 chars</div>
                        <div className="hash-box hash-box--small">File B → 64 chars</div>
                        <div className="hash-box hash-box--small">File C → 64 chars</div>
                    </div>
                    <div className="scene-arrow">→</div>
                    <div className="hash-box hash-box--blue">{isBn ? "এই fingerprint-ই sign করা হয়" : "This fingerprint gets signed"}</div>
                </div>
            </div>
        </div>
    );
}
