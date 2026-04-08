import { IdentityScene } from "./IdentityScene";
import { DocumentScene } from "./DocumentScene";
import { HashingScene } from "./HashingScene";
import { SigningScene } from "./SigningScene";
import { PackagingScene } from "./PackagingScene";
import { VerificationScene } from "./VerificationScene";
import { TrustScene } from "./TrustScene";
import { UseCasesScene } from "./UseCasesScene";

export function Scene({ step, lang }) {
  return (
    <div className={`scene scene--${step.id}`}>
      {step.id === "identity" && <IdentityScene lang={lang} />}
      {step.id === "document" && <DocumentScene lang={lang} />}
      {step.id === "hashing" && <HashingScene lang={lang} />}
      {step.id === "signing" && <SigningScene lang={lang} />}
      {step.id === "packaging" && <PackagingScene lang={lang} />}
      {step.id === "verification" && <VerificationScene lang={lang} />}
      {step.id === "trust" && <TrustScene lang={lang} />}
      {step.id === "use-cases" && <UseCasesScene lang={lang} />}
    </div>
  );
}

export * from "./IdentityScene";
export * from "./DocumentScene";
export * from "./HashingScene";
export * from "./SigningScene";
export * from "./PackagingScene";
export * from "./VerificationScene";
export * from "./TrustScene";
export * from "./UseCasesScene";
