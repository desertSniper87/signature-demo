import { useState } from "react";

export function TrustLab({ lang }) {
    const isBn = lang === "bn";
    const [status, setStatus] = useState("GOOD");
    const [checking, setChecking] = useState(false);
    const [lastStatus, setLastStatus] = useState(null);
    const [activeCert, setActiveCert] = useState("user");

    const certs = {
        user: { subject: "CN=Rima Akter, OU=Corporate Signer", issuer: "CN=Bangladesh Enterprise Issuing CA", valid: "2026-01-01 to 2027-01-01", serial: "74:C2:91:8F:4B" },
        intermediate: { subject: "CN=Bangladesh Enterprise Issuing CA", issuer: "CN=Bangladesh CCA Root", valid: "2024-01-01 to 2029-01-01", serial: "11:A3:BB:00:FF" },
        root: { subject: "CN=Bangladesh CCA Root", issuer: "CN=Bangladesh CCA Root", valid: "2020-01-01 to 2040-01-01", serial: "01:00:00:00:01" },
    };

    const runCheck = () => {
        setChecking(true);
        setLastStatus(null);
        window.setTimeout(() => {
            setChecking(false);
            setLastStatus(status);
        }, 900);
    };

    return (
        <details className="deep-dive" open>
            <summary>{isBn ? "Trust দেখুন: chain + revocation" : "Inspect trust: chain + revocation"}</summary>
            <div className="deep-dive-body">
                <p>{isBn ? "Valid signature-এর পরও trusted issuer দরকার। Verifier certificate chain ধরে trusted root পর্যন্ত উঠে যায়, তারপর দেখে certificate revoke হয়েছে কি গঠন কিনা।" : "A valid signature still needs a trusted issuer. The verifier checks the certificate chain upward to a trusted root, then confirms the certificate has not been revoked."}</p>
                <div className="chain-rail">
                    <button type="button" className={activeCert === "user" ? "chain-btn is-active" : "chain-btn"} onClick={() => setActiveCert("user")}>User Cert</button>
                    <button type="button" className={activeCert === "intermediate" ? "chain-btn is-active" : "chain-btn"} onClick={() => setActiveCert("intermediate")}>Intermediate CA</button>
                    <button type="button" className={activeCert === "root" ? "chain-btn is-active" : "chain-btn"} onClick={() => setActiveCert("root")}>Root CA</button>
                    <span>Trusted System</span>
                </div>
                <div className="certificate-table">
                    <div>
                        <span>Subject</span>
                        <strong>{certs[activeCert].subject}</strong>
                    </div>
                    <div>
                        <span>Issuer</span>
                        <strong>{certs[activeCert].issuer}</strong>
                    </div>
                    <div>
                        <span>Validity</span>
                        <strong>{certs[activeCert].valid}</strong>
                    </div>
                    <div>
                        <span>Serial</span>
                        <strong>{certs[activeCert].serial}</strong>
                    </div>
                </div>
                <div className="info-grid">
                    <div>
                        <strong>Trust store</strong>
                        <span>{isBn ? "Operating system আর browser trusted root certificate নিয়ে আসে।" : "Operating systems and browsers ship with trusted root certificates."}</span>
                    </div>
                    <div>
                        <strong>Chain validation</strong>
                        <span>{isBn ? "প্রতিটি certificate পরের issuer-এর সাথে check হয় যতক্ষণ না root anchor-এ পৌঁছায়।" : "Each certificate is checked against the next issuer until the root anchor is reached."}</span>
                    </div>
                    <div>
                        <strong>OCSP vs CRL</strong>
                        <span>{isBn ? "OCSP live status জিজ্ঞেস করে। CRL সময় সময় revocation list বিতরণ করে।" : "OCSP asks for live status. CRL distributes revocation lists periodically."}</span>
                    </div>
                </div>
                <div className="attack-note">
                    <strong>{isBn ? "What if?" : "What if?"}</strong>
                    <p>
                        {isBn
                            ? "Certificate expire হলে বা revoke হলে chain trust আর timestamp policy decide করে পুরনো signature টিকবে কি না।"
                            : "If the certificate expires or gets revoked, chain validation and timestamp policy decide whether an older signature still stands."}
                    </p>
                </div>
                <div className="ocsp-panel">
                    <label htmlFor="ocsp-status">{isBn ? "Simulation target" : "Simulation target"}</label>
                    <select id="ocsp-status" value={status} onChange={(event) => setStatus(event.target.value)}>
                        <option value="GOOD">GOOD</option>
                        <option value="REVOKED">REVOKED</option>
                        <option value="UNKNOWN">UNKNOWN</option>
                    </select>
                    <button className="action-button" type="button" onClick={runCheck} disabled={checking}>
                        {checking ? (isBn ? "Revocation check হচ্ছে..." : "Checking revocation...") : isBn ? "OCSP simulation চালান" : "Run OCSP simulation"}
                    </button>
                    {lastStatus ? (
                        <div className={`ocsp-result ocsp-result--${lastStatus.toLowerCase()}`}>
                            OCSP Response: {lastStatus}
                        </div>
                    ) : null}
                </div>
                <p className="identity-transition">{isBn ? "Trust একটি single step নয়। এটি একটি system: identity, hashing, signing, verification, chain validation, আর status check একসাথে কাজ করে।" : "Trust is not a single step. It is a system: identity, hashing, signing, verification, chain validation, and status checks working together."}</p>
            </div>
        </details>
    );
}
