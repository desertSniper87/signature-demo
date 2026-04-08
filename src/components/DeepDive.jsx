import { HashLab, IdentityLab, SigningLab, TrustLab, VerificationLab } from "./labs";

export function DeepDive({ stepId, copy, lang }) {
  if (stepId === "identity") {
    return <IdentityLab lang={lang} />;
  }

  if (stepId === "document") {
    return (
      <details className="deep-dive" open>
        <summary>{copy.documentDiveSummary}</summary>
        <div className="deep-dive-body">
          <div className="document-card">
            <span className="doc-line">{copy.documentDiveLines[0]}</span>
            <span className="doc-line">{copy.documentDiveLines[1]}</span>
            <span className="doc-line doc-line--warn">{copy.documentDiveLines[2]}</span>
          </div>
          <p>{copy.documentDiveBody}</p>
        </div>
      </details>
    );
  }

  if (stepId === "hashing") {
    return <HashLab lang={lang} />;
  }

  if (stepId === "signing") {
    return <SigningLab lang={lang} />;
  }

  if (stepId === "packaging") {
    return (
      <details className="deep-dive" open>
        <summary>{copy.packagingDiveSummary}</summary>
        <div className="deep-dive-body">
          <div className="package-stack">
            {copy.packagingItems.map((item) => (
              <div key={item}>{item}</div>
            ))}
          </div>
          <p>{copy.packagingBody}</p>
        </div>
      </details>
    );
  }

  if (stepId === "verification") {
    return <VerificationLab lang={lang} />;
  }

  if (stepId === "trust") {
    return <TrustLab lang={lang} />;
  }

  return (
    <details className="deep-dive" open>
      <summary>{copy.useCaseDiveSummary}</summary>
      <div className="deep-dive-body">
        <div className="use-case-rail">
          {copy.useCaseRail.map((item) => (
            <span key={item}>{item}</span>
          ))}
        </div>
        <div className="chain-rail">
          {copy.useCaseChain.map((item) => (
            <span key={item}>{item}</span>
          ))}
        </div>
        <p>{copy.useCaseBody}</p>
      </div>
    </details>
  );
}
