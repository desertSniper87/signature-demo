import { useState } from "react";
import { VERIFY_SOURCE_TEXT } from "../../data/content";
import { digestText, encoder, toBase64 } from "../../utils/crypto";

export function VerificationLab({ lang }) {
    const isBn = lang === "bn";
    const [signatureState, setSignatureState] = useState(null);
    const [docText, setDocText] = useState(VERIFY_SOURCE_TEXT);
    const [result, setResult] = useState(null);
    const [busy, setBusy] = useState(false);

    const signOriginal = async () => {
        const keyPair = await crypto.subtle.generateKey(
            {
                name: "RSA-PSS",
                modulusLength: 2048,
                publicExponent: new Uint8Array([1, 0, 1]),
                hash: "SHA-256",
            },
            true,
            ["sign", "verify"],
        );

        const signature = await crypto.subtle.sign(
            { name: "RSA-PSS", saltLength: 32 },
            keyPair.privateKey,
            encoder.encode(VERIFY_SOURCE_TEXT),
        );

        setSignatureState({ keyPair, signature });
        setDocText(VERIFY_SOURCE_TEXT);
        setResult(null);
    };

    const verifyCurrent = async () => {
        if (!signatureState) {
            return;
        }

        setBusy(true);
        try {
            const verified = await crypto.subtle.verify(
                { name: "RSA-PSS", saltLength: 32 },
                signatureState.keyPair.publicKey,
                signatureState.signature,
                encoder.encode(docText),
            );

            const currentHash = await digestText(docText);
            const originalHash = await digestText(VERIFY_SOURCE_TEXT);
            const publicKey = await crypto.subtle.exportKey("spki", signatureState.keyPair.publicKey);
            setResult({ verified, currentHash, originalHash, publicKey: toBase64(publicKey) });
        } finally {
            setBusy(false);
        }
    };

    return (
        <details className="deep-dive" open>
            <summary>{isBn ? "নিজে verify করুন: public key check" : "Verify it yourself: public key check"}</summary>
            <div className="deep-dive-body">
                <p>{isBn ? "Verification হলো public-key operation। Verifier document hash আবার বের করে, signature check করে, তারপর সিদ্ধান্ত নেয় signature এখনো valid কি না।" : "Verification is a public-key operation. The verifier recomputes the document hash, checks the signature, and decides whether the signature is still valid."}</p>
                <div className="demo-actions">
                    <button className="action-button" type="button" onClick={signOriginal}>
                        {isBn ? "Original signature তৈরি করুন" : "Generate original signature"}
                    </button>
                    <button
                        className="action-button action-button--ghost"
                        type="button"
                        onClick={() => {
                            setDocText("Board Resolution\nApproved by: Ayesha Khan\nDate: 09 Apr 2026");
                            setResult(null);
                        }}
                    >
                        {isBn ? "Document tamper করুন" : "Tamper the document"}
                    </button>
                    <button
                        className="action-button action-button--ghost"
                        type="button"
                        onClick={() => {
                            setDocText(VERIFY_SOURCE_TEXT);
                            setResult(null);
                        }}
                    >
                        {isBn ? "Restore original" : "Restore original"}
                    </button>
                    <button className="action-button action-button--ghost" type="button" onClick={verifyCurrent} disabled={!signatureState || busy}>
                        {busy ? "Verifying..." : isBn ? "বর্তমান document verify করুন" : "Verify current document"}
                    </button>
                </div>
                <textarea className="code-input" value={docText} onChange={(event) => setDocText(event.target.value)} spellCheck="false" />
                <div className="hash-output">
                    <div>
                        <span className="output-label">Public key</span>
                        <code>
                            {result?.publicKey
                                ? `${result.publicKey.slice(0, 88)}...`
                                : signatureState
                                    ? isBn
                                        ? "Verify-এর পর দেখা যাবে"
                                        : "Ready after verify"
                                    : isBn
                                        ? "আগে signature তৈরি করুন"
                                        : "Generate a signature first"}
                        </code>
                    </div>
                    <div>
                        <span className="output-label">Rule</span>
                        <strong>{isBn ? "যে কেউ verify করতে পারে" : "Anyone can verify"}</strong>
                    </div>
                </div>
                {result ? (
                    <>
                        <div className={result.verified ? "verify-result is-valid" : "verify-result is-invalid"}>
                            <strong>{result.verified ? "VALID" : "INVALID"}</strong>
                            <span>{isBn ? "Original" : "Original"}: {result.originalHash.slice(0, 16)}...</span>
                            <span>{isBn ? "Current" : "Current"}: {result.currentHash.slice(0, 16)}...</span>
                        </div>
                        <div className="verify-grid">
                            <div className="verify-card">
                                <span>{isBn ? "Expected hash" : "Expected hash"}</span>
                                <strong>{result.originalHash.slice(0, 16)}...</strong>
                            </div>
                            <div className="verify-card">
                                <span>{isBn ? "Current hash" : "Current hash"}</span>
                                <strong>{result.currentHash.slice(0, 16)}...</strong>
                            </div>
                        </div>
                    </>
                ) : null}
                <div className="info-grid">
                    <div>
                        <strong>Public key operation</strong>
                        <span>{isBn ? "Verifier certificate-এর public key ব্যবহার করে, private key কখনো নয়।" : "The verifier uses the public key from the certificate, never the private key."}</span>
                    </div>
                    <div>
                        <strong>{isBn ? "Hash তুলনা" : "Compare hashes"}</strong>
                        <span>{isBn ? "Signature check আর recomputed hash দুটোই মিললে তবেই verification সফল হয়।" : "Verification succeeds only when the signature check and recomputed hash both match."}</span>
                    </div>
                    <div>
                        <strong>Independent trust check</strong>
                        <span>{isBn ? "যে কোনো recipient একই process repeat করে একই result পেতে পারে।" : "Any recipient can repeat the same process and reach the same result."}</span>
                    </div>
                </div>
                <p className="identity-transition">{isBn ? "Signature valid হতে পারে। কিন্তু certificate-টিকেও কি trust করবেন?" : "The signature may be valid. But should you trust the certificate itself?"}</p>
            </div>
        </details>
    );
}
