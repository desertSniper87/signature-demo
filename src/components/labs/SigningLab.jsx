import { useEffect, useState } from "react";
import { INITIAL_HASH_TEXT } from "../../data/content";
import { digestText, encoder, toBase64 } from "../../utils/crypto";
import { Tooltip } from "../Tooltip";

export function SigningLab({ lang }) {
    const isBn = lang === "bn";
    const [mode, setMode] = useState("HSM");
    const [signature, setSignature] = useState("");
    const [previousSignature, setPreviousSignature] = useState("");
    const [hashHex, setHashHex] = useState("");
    const [busy, setBusy] = useState(false);
    const [text, setText] = useState(INITIAL_HASH_TEXT);

    useEffect(() => {
        let active = true;
        digestText(text).then((value) => active && setHashHex(value));
        return () => {
            active = false;
        };
    }, [text]);

    const handleSign = async () => {
        setBusy(true);
        try {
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

            const fingerprint = await digestText(text);
            const signed = await crypto.subtle.sign(
                { name: "RSA-PSS", saltLength: 32 },
                keyPair.privateKey,
                encoder.encode(fingerprint),
            );

            setSignature(toBase64(signed));
            setPreviousSignature((current) => (signature ? signature : current));
        } finally {
            setBusy(false);
        }
    };

    return (
        <details className="deep-dive" open>
            <summary>{isBn ? "নিজে sign করুন: fingerprint + private key" : "Try signing: fingerprint + private key"}</summary>
            <div className="deep-dive-body">
                <p>{isBn ? "Signing পুরো document encrypt করে না। এটি document fingerprint-এর উপর private key operation চালিয়ে একটি cryptographic blob তৈরি করে।" : "Signing does not encrypt the whole document. It applies the private key operation to the document fingerprint and produces a cryptographic blob."}</p>
                <div className="mode-switch" role="group" aria-label="Signing mode selection">
                    {["HSM", "Smart Card", "Mobile"].map((item) => (
                        <button key={item} type="button" className={mode === item ? "chip is-active" : "chip"} onClick={() => setMode(item)} aria-pressed={mode === item} aria-label={`Select ${item} mode`}>
                            {item}
                        </button>
                    ))}
                </div>
                <p className="demo-note">
                    {isBn ? (
                        <>
                            Selected flow: <strong>{mode}</strong>. Demo browser-এর ভিতরে fingerprint string sign করে private key step দেখায়।
                        </>
                    ) : (
                        <>
                            Flow selected: <strong>{mode}</strong>. Demo signs the fingerprint string in-browser to illustrate the private key step.
                        </>
                    )}
                </p>
                <textarea className="code-input" value={text} onChange={(event) => setText(event.target.value)} spellCheck="false" />
                <div className="hash-output">
                    <div>
                        <span className="output-label">Hash</span>
                        <code>{hashHex || "Computing..."}</code>
                    </div>
                    <div>
                        <span className="output-label">Operation</span>
                        <strong>
                            <Tooltip term="Private key sign" definition={isBn ? "গোপন চাবি দিয়ে হ্যাশকে এনক্রিপ্ট করার প্রক্রিয়া।" : "The process of encrypting the hash with a secret key."} />
                        </strong>
                    </div>
                </div>
                <button className="action-button" type="button" onClick={handleSign} disabled={busy} aria-label="Sign this fingerprint">
                    {busy ? "Signing..." : isBn ? "এই fingerprint sign করুন" : "Sign this fingerprint"}
                </button>
                {signature ? (
                    <div className="signature-output">
                        <span className="output-label">Signature (Base64)</span>
                        <code>{signature.slice(0, 144)}...</code>
                        <p className="demo-note">
                            {isBn ? "Signature readable document নয়। এটি এমন একটি cryptographic blob যা অন্যরা verify করতে পারে।" : "Signature != readable document. It is a cryptographic blob others can verify."}
                        </p>
                        <div className="signature-stamp">
                            <svg viewBox="0 0 300 100" width="100%" style={{ border: "2px solid var(--accent, #dc3545)", borderRadius: "8px", marginTop: "1rem" }}>
                                <rect width="100%" height="100%" fill="transparent" />
                                <text x="50%" y="35" textAnchor="middle" fill="var(--accent, #dc3545)" fontSize="18" fontWeight="bold">Signed: Rahim Uddin</text>
                                <text x="50%" y="60" textAnchor="middle" fill="currentColor" fontSize="12">{new Date().toLocaleDateString()} {new Date().toLocaleTimeString()}</text>
                                <text x="50%" y="80" textAnchor="middle" fill="currentColor" fontSize="10">Fingerprint: {hashHex.slice(0, 24)}...</text>
                            </svg>
                        </div>
                    </div>
                ) : null}
                {previousSignature && signature ? (
                    <div className="signature-compare">
                        <div className="document-card">
                            <span className="output-label">{isBn ? "Previous signature" : "Previous signature"}</span>
                            <code>{previousSignature.slice(0, 88)}...</code>
                        </div>
                        <div className="document-card">
                            <span className="output-label">{isBn ? "New signature" : "New signature"}</span>
                            <code>{signature.slice(0, 88)}...</code>
                        </div>
                        <p className="identity-transition">
                            {isBn
                                ? "একই document হলেও নতুন key দিয়ে sign করলে signature বদলে যায়।"
                                : "The same document signed with a different key produces a different signature."}
                        </p>
                    </div>
                ) : null}
                <div className="info-grid">
                    <div>
                        <strong>Private key operation</strong>
                        <span>{isBn ? "Signing signer-এর private key দিয়েই হয়, public key দিয়ে নয়।" : "Signing happens with the signer's private key, not with the public key."}</span>
                    </div>
                    <div>
                        <strong>{isBn ? "পুরো document encryption নয়" : "Not full-document encryption"}</strong>
                        <span>{isBn ? "System পুরো file ciphertext বানায় না, hash-টিকেই sign করে।" : "The system signs the hash, not the entire file byte-for-byte as ciphertext."}</span>
                    </div>
                    <div>
                        <strong>Typical algorithms</strong>
                        <span>{isBn ? "বাস্তব system-এ policy আর infrastructure অনুযায়ী RSA বা ECDSA ব্যবহৃত হয়।" : "Real systems often use RSA or ECDSA, depending on policy and infrastructure."}</span>
                    </div>
                </div>
                <div className="attack-note">
                    <strong>{isBn ? "What if?" : "What if?"}</strong>
                    <p>
                        {isBn
                            ? "যদি কেউ Rahim-এর private key পেয়ে যায়, PIN, HSM, device protection, আর revocation-ই ক্ষতি থামানোর শেষ লাইন।"
                            : "If someone gets Rahim's private key, PINs, HSMs, device controls, and revocation become the last line of defense."}
                    </p>
                </div>
                <p className="identity-transition">{isBn ? "Signature তৈরি হয়েছে। এখন যে কেউ দেখে নিতে পারে এটি valid কি না।" : "The signature is created. Now anyone can check whether it is valid."}</p>
            </div>
        </details>
    );
}
