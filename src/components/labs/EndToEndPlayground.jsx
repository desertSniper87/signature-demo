import { useEffect, useState } from "react";
import { digestText, encoder, fromBase64, toBase64 } from "../../utils/crypto";

export function EndToEndPlayground({ copy }) {
    const [text, setText] = useState("Contract ID: 8734\nSigner: Tania Islam\nAmount: 220000 BDT");
    const [hashHex, setHashHex] = useState("");
    const [signature, setSignature] = useState("");
    const [verification, setVerification] = useState(null);
    const [keyPair, setKeyPair] = useState(null);

    useEffect(() => {
        let active = true;
        digestText(text).then((value) => active && setHashHex(value));
        return () => {
            active = false;
        };
    }, [text]);

    const generateSignature = async () => {
        const nextKeyPair =
            keyPair ||
            (await crypto.subtle.generateKey(
                {
                    name: "RSA-PSS",
                    modulusLength: 2048,
                    publicExponent: new Uint8Array([1, 0, 1]),
                    hash: "SHA-256",
                },
                true,
                ["sign", "verify"],
            ));

        if (!keyPair) {
            setKeyPair(nextKeyPair);
        }

        const signed = await crypto.subtle.sign(
            { name: "RSA-PSS", saltLength: 32 },
            nextKeyPair.privateKey,
            encoder.encode(text),
        );

        setSignature(toBase64(signed));
        setVerification(null);
    };

    const verifySignature = async () => {
        if (!keyPair || !signature) {
            return;
        }

        const verified = await crypto.subtle.verify(
            { name: "RSA-PSS", saltLength: 32 },
            keyPair.publicKey,
            fromBase64(signature),
            encoder.encode(text),
        );

        setVerification(verified);
    };

    return (
        <div className="playground-grid">
            <textarea className="code-input code-input--large" value={text} onChange={(event) => setText(event.target.value)} spellCheck="false" />
            <div className="playground-output">
                <div className="stack-card">
                    <span className="output-label">{copy.endToEndOutput.hash}</span>
                    <code>{hashHex || "..."}</code>
                </div>
                <div className="demo-actions">
                    <button className="action-button" type="button" onClick={generateSignature}>
                        {copy.endToEndButtons.sign}
                    </button>
                    <button className="action-button action-button--ghost" type="button" onClick={verifySignature} disabled={!signature}>
                        {copy.endToEndButtons.verify}
                    </button>
                </div>
                <div className="stack-card">
                    <span className="output-label">{copy.endToEndOutput.signature}</span>
                    <code>{signature ? `${signature.slice(0, 160)}...` : copy.endToEndOutput.noSignature}</code>
                </div>
                <div className={verification === null ? "playground-status" : verification ? "playground-status is-valid" : "playground-status is-invalid"}>
                    {verification === null ? copy.endToEndOutput.pending : verification ? copy.endToEndOutput.valid : copy.endToEndOutput.invalid}
                </div>
            </div>
        </div>
    );
}
