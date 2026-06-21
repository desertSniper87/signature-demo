import { useEffect, useState } from "react";
import { INITIAL_HASH_CHANGED_TEXT, INITIAL_HASH_TEXT } from "../../data/content";
import { countDiff, digestText } from "../../utils/crypto";
import { Tooltip } from "../Tooltip";

export function HashLab({ lang }) {
    const isBn = lang === "bn";
    const [text, setText] = useState(INITIAL_HASH_TEXT);
    const [hashHex, setHashHex] = useState("");
    const [baselineHash, setBaselineHash] = useState("");
    const [changedHash, setChangedHash] = useState("");

    useEffect(() => {
        let active = true;
        digestText(INITIAL_HASH_TEXT).then((value) => active && setBaselineHash(value));
        digestText(text).then((value) => active && setHashHex(value));
        digestText(INITIAL_HASH_CHANGED_TEXT).then((value) => active && setChangedHash(value));
        return () => {
            active = false;
        };
    }, [text]);

    const diffCount = countDiff(baselineHash, hashHex);
    const changedVsOriginal = countDiff(baselineHash, changedHash);
    const normalizedText = text.replace(/\r\n/g, "\n");
    const quickExample =
        normalizedText === "Hello" ? "hello" : normalizedText === "hello" ? "Hello" : "Hello";

    const renderHashDiff = (hashStr, baselineStr) => {
        if (!hashStr || !baselineStr) return hashStr || "Computing...";
        return hashStr.split("").map((c, i) => (
            <span key={i} className={c !== baselineStr[i] ? "highlight" : ""}>{c}</span>
        ));
    };

    return (
        <details className="deep-dive" open>
            <summary>{isBn ? "নিজে চেষ্টা করুন: একটি character বদলান" : "Try it yourself: change one character"}</summary>
            <div className="deep-dive-body">
                <p>{isBn ? "Text লিখুন বা document excerpt paste করুন। Hash সঙ্গে সঙ্গে update হবে। ছোট edit-ও পুরো ভিন্ন fingerprint তৈরি করে।" : "Type text or paste a document excerpt. The hash updates instantly. A tiny edit creates a completely different fingerprint."}</p>
                <div className="demo-actions">
                    <button className="action-button" type="button" onClick={() => setText("Hello")} aria-label="Set text to Hello">
                        Use: Hello
                    </button>
                    <button className="action-button action-button--ghost" type="button" onClick={() => setText(quickExample)} aria-label="Toggle text case">
                        {isBn ? "Case বদলান" : "Toggle case"}
                    </button>
                    <button className="action-button action-button--ghost" type="button" onClick={() => setText(INITIAL_HASH_TEXT)} aria-label="Reset document to original text">
                        {isBn ? "Document reset" : "Reset document"}
                    </button>
                </div>
                <textarea className="code-input" value={text} onChange={(event) => setText(event.target.value)} spellCheck="false" />
                <div className="hash-compare">
                    <div className="document-card">
                        <span className="output-label">{isBn ? "Original document" : "Original document"}</span>
                        <strong>Amount: 500000 BDT</strong>
                        <code>{renderHashDiff(baselineHash, baselineHash)}</code>
                    </div>
                    <div className="document-card">
                        <span className="output-label">{isBn ? "Tiny change" : "Tiny change"}</span>
                        <strong>Amount: 900000 BDT</strong>
                        <code>{renderHashDiff(changedHash, baselineHash)}</code>
                    </div>
                </div>
                <div className="hash-output">
                    <div>
                        <span className="output-label">
                            <Tooltip term="SHA-256" definition={isBn ? "একটি ক্রিপ্টোগ্রাফিক অ্যালগরিদম যা যেকোনো ডেটাকে ৬৪ অক্ষরের হ্যাশে রূপান্তর করে।" : "A cryptographic algorithm that converts any data into a 64-character hash."} />
                        </span>
                        <code>{renderHashDiff(hashHex, baselineHash)}</code>
                    </div>
                    <div>
                        <span className="output-label">{isBn ? "Changed positions" : "Changed positions"}</span>
                        <strong>{diffCount}</strong>
                    </div>
                </div>
                <div className="info-grid">
                    <div>
                        <strong>Deterministic</strong>
                        <span>{isBn ? "একই input সবসময় একই fingerprint তৈরি করে।" : "The same input always produces the same fingerprint."}</span>
                    </div>
                    <div>
                        <strong className="output-label">
                            <Tooltip term="Fixed length" definition={isBn ? "যেকোনো সাইজের input-এর জন্য output সবসময় একই দৈর্ঘ্যের হবে।" : "The output will always be the same length, regardless of input size."} />
                        </strong>
                        <span>{isBn ? "File size যাই হোক, SHA-256 সবসময় একই output size দেয়।" : "SHA-256 always returns the same output size, regardless of file size."}</span>
                    </div>
                    <div>
                        <strong>Hard to collide</strong>
                        <span>{isBn ? "বাস্তবে দুইটি আলাদা document-এর একই hash হওয়ার কথা নয়।" : "Two different documents should not produce the same hash in practice."}</span>
                    </div>
                </div>
                <div className="attack-note">
                    <strong>{isBn ? "What if?" : "What if?"}</strong>
                    <p>
                        {isBn
                            ? "যদি attacker loan amount 500,000 থেকে 900,000 করে দেয়, hash সঙ্গে সঙ্গে বদলে যাবে এবং digital wax seal ভেঙে যাবে।"
                            : "If an attacker changes the loan amount from 500,000 to 900,000, the hash changes instantly and the digital wax seal breaks."}
                    </p>
                </div>
                <p className="identity-transition">{isBn ? `Original আর tiny change ${changedVsOriginal} position-এ ভিন্ন। এখন আমরা জানি document বদলেছে কি না। কিন্তু approve করেছিল কে?` : `Original vs tiny change differs in ${changedVsOriginal} positions. We now know if the document has changed. But how do we prove who approved it?`}</p>
            </div>
        </details>
    );
}
