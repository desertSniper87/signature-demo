export const INITIAL_HASH_TEXT = "Loan Agreement\nBorrower: Rahim Uddin\nAmount: 500000 BDT";
export const INITIAL_HASH_CHANGED_TEXT = "Loan Agreement\nBorrower: Rahim Uddin\nAmount: 900000 BDT";
export const VERIFY_SOURCE_TEXT = "Board Resolution\nApproved by: Ayesha Khan\nDate: 08 Apr 2026";
export const LANG_STORAGE_KEY = "signature-demo-lang";
export const LANGUAGES = [
  { code: "en", label: "English" },
  { code: "bn", label: "বাংলা" },
];

export const IDENTITY_PROFILES = [
  {
    name: "Rahim Uddin",
    issuer: "Bangladesh Certifying Authority",
    subject: "CN=Rahim Uddin, C=BD",
    validFrom: "08 Apr 2026",
    validTo: "08 Apr 2027",
    publicKey: "RSA 2048 / 03:A7:91:4C:8E",
  },
  {
    name: "Ayesha Khan",
    issuer: "National Trust CA",
    subject: "CN=Ayesha Khan, C=BD",
    validFrom: "08 Apr 2026",
    validTo: "08 Apr 2027",
    publicKey: "RSA 2048 / 0F:62:AB:77:91",
  },
  {
    name: "Nusrat Jahan",
    issuer: "Government Root Trust",
    subject: "CN=Nusrat Jahan, C=BD",
    validFrom: "08 Apr 2026",
    validTo: "08 Apr 2027",
    publicKey: "RSA 2048 / 71:2C:EE:04:5A",
  },
];

export const STEP_CONTENT = {
  en: [
    {
      id: "identity",
      label: "01",
      kicker: "Identity",
      question: "Who signed this?",
      title: "Before you trust a signature, you must trust who it belongs to.",
      plain: "Trust begins with identity, not the document.",
      intro:
        "Someone appears, doubt follows, identity is verified, a certificate is issued, and a key pair is created. Only then do we know who can sign.",
      stageTitle: "Identity to Key Pair",
      tldr: "You cannot trust a signature until you trust who owns it.",
      summary: [
        "A signature means nothing if you cannot trust who owns it.",
        "Real-world identity must be verified and bound to a certificate by a trusted authority.",
        "The certificate carries the public key. The signer keeps the private key.",
      ],
      bridge: "We now know who can sign. But how do we protect the document itself?",
    },
    {
      id: "document",
      label: "02",
      kicker: "Document",
      question: "What exactly are we trying to trust?",
      title: "A document can look complete and still be untrusted.",
      plain: "A document can exist before it becomes trustworthy.",
      intro:
        "PDF, contract, consent form, loan approval, procurement note. The document exists, but authenticity is still not proven.",
      stageTitle: "A document appears",
      tldr: "A readable document is not the same thing as a trustworthy one.",
      summary: [
        "A document can move fast and still remain untrusted.",
        "Signature turns content into a claim backed by identity.",
      ],
      bridge: "The document exists. Now we need a way to detect even the smallest change.",
    },
    {
      id: "hashing",
      label: "03",
      kicker: "Hashing",
      question: "Has this document been changed?",
      title: "We do not trust the appearance of a document. We trust its fingerprint.",
      plain: "A tiny change creates a completely different fingerprint.",
      intro:
        "The document is reduced to a mathematical fingerprint. Change one character, one amount, or one date, and the fingerprint changes completely.",
      stageTitle: "Integrity through hashing",
      tldr: "Hashing turns the whole document into one tamper-sensitive fingerprint.",
      summary: [
        "Hash is the fingerprint of the document.",
        "Even a tiny edit produces a dramatically different result.",
        "This fixed-length fingerprint is what gets signed next.",
      ],
      bridge: "Now we have the fingerprint. Who is allowed to approve it?",
    },
    {
      id: "signing",
      label: "04",
      kicker: "Signing",
      question: "Who approved this document?",
      title: "A verified identity approves the document by signing its fingerprint.",
      plain: "The document fingerprint is locked using the signer's private key.",
      intro:
        "Identity and hash finally meet here. The certificate identifies the signer, the private key performs the signing, and the result attaches back to the document as proof.",
      stageTitle: "Identity meets hash",
      tldr: "Signing is the moment identity and document integrity become one proof.",
      summary: [
        "Only the private-key holder can create the signature.",
        "The signature binds signer identity and document integrity together.",
        "Without the right private key, the signature cannot be forged in practice.",
      ],
      bridge: "The signature exists. But how can everyone else check it independently?",
    },
    {
      id: "packaging",
      label: "05",
      kicker: "Packaging",
      question: "How does the verifier get the context?",
      title: "Document, signature, and certificate get bundled together.",
      plain: "Verification works better when proof travels with the file.",
      intro:
        "CMS / PKCS#7 style packaging keeps the signature portable. The verifier gets the file and the trust context together.",
      stageTitle: "Everything gets bundled",
      tldr: "Proof becomes useful when it travels with the document.",
      summary: [
        "Verification data travels with the document.",
        "Portable trust matters when files leave your own system.",
      ],
      bridge: "Now the verifier has the document and the proof. How do they check it?",
    },
    {
      id: "verification",
      label: "06",
      kicker: "Verification",
      question: "Can I trust this signature?",
      title: "Anyone can independently verify the signature using the public key.",
      plain: "Verification checks both signer identity and document integrity.",
      intro:
        "A receiver gets the signed document, recomputes the fingerprint, uses the public key from the certificate, and checks whether everything still matches.",
      stageTitle: "Verify independently",
      tldr: "Verification is independent: anyone can repeat it and get the same answer.",
      summary: [
        "Anyone can verify. Only one person needed to sign.",
        "Matching hashes mean the document is intact and the signature is cryptographically valid.",
        "Any document change or wrong key causes verification to fail.",
      ],
      bridge: "The signature may be valid. But should you trust the certificate itself?",
    },
    {
      id: "trust",
      label: "07",
      kicker: "Trust Chain",
      question: "Why should I trust this certificate?",
      title: "A signature is only as trustworthy as the authority behind it.",
      plain: "Trust is not in the signature alone. It comes from a chain of trusted authorities.",
      intro:
        "A valid signature can still come from an unknown issuer. Real trust appears only when the certificate chain reaches a trusted root and the certificate status is still good.",
      stageTitle: "Trust chain",
      tldr: "Valid is not enough. Trust depends on the authority chain behind the certificate.",
      summary: [
        "Certificate Authorities issue certificates and create the hierarchy of trust.",
        "Your system trusts roots, then validates each link upward through the chain.",
        "OCSP or CRL checks confirm whether the certificate is still valid right now.",
      ],
      bridge: "Trust is not a single feature. It is a system working end to end.",
    },
    {
      id: "use-cases",
      label: "08",
      kicker: "Use Cases",
      question: "Where does this actually help?",
      title: "In the end, the winner is not crypto. It is workflow.",
      plain: "The business win is less friction with better proof.",
      intro:
        "Bank forms, eKYC, contracts, procurement, government approvals. Digital signature succeeds when it removes friction without weakening proof.",
      stageTitle: "Real world",
      tldr: "The real win is better workflow with stronger proof.",
      summary: [
        "Less courier. Less ambiguity. Better accountability.",
        "Trust becomes operational, not ceremonial.",
      ],
    },
  ],
  bn: [
    {
      id: "identity",
      label: "01",
      kicker: "পরিচয়",
      question: "কে এটি স্বাক্ষর করেছে?",
      title: "একটি signature-কে trust করার আগে জানতে হবে, এটি কার।",
      plain: "Trust শুরু হয় identity থেকে, document থেকে নয়।",
      intro:
        "প্রথমে একজন মানুষ দেখা দেয়, তারপর সন্দেহ আসে, identity verify হয়, certificate ইস্যু হয়, তারপর key pair তৈরি হয়। তখনই বোঝা যায় কে sign করতে পারে।",
      stageTitle: "Identity থেকে Key Pair",
      tldr: "Signature trust করার আগে signer-এর identity trust করতে হবে।",
      summary: [
        "Signature-এর মালিক কে, তা জানা না থাকলে signature-এর অর্থ নেই।",
        "বাস্তব জগতের identity trusted authority-এর মাধ্যমে certificate-এ bind হতে হয়।",
        "Certificate public key বহন করে। Private key থাকে owner-এর কাছে।",
      ],
      bridge: "এখন আমরা জানি কে sign করতে পারে। কিন্তু document-টাকেই কীভাবে সুরক্ষিত করব?",
    },
    {
      id: "document",
      label: "02",
      kicker: "ডকুমেন্ট",
      question: "কোন জিনিসটাকে trust করতে হবে?",
      title: "একটি document দেখতে ঠিকঠাক হতে পারে, তবু trusted নাও হতে পারে।",
      plain: "Trustworthy হওয়ার আগেই একটি document থাকতে পারে।",
      intro:
        "PDF, contract, consent form, loan approval, procurement note. Document আছে, কিন্তু authenticity এখনো প্রমাণিত নয়।",
      stageTitle: "ডকুমেন্টের উপস্থিতি",
      tldr: "Readable document আর trustworthy document এক জিনিস নয়।",
      summary: [
        "Document দ্রুত ছড়াতে পারে, তবু untrusted থাকতে পারে।",
        "Signature content-কে identity-backed claim-এ পরিণত করে।",
      ],
      bridge: "Document আছে। এখন এমন একটি উপায় চাই, যা ক্ষুদ্রতম পরিবর্তনও ধরে ফেলবে।",
    },
    {
      id: "hashing",
      label: "03",
      kicker: "হ্যাশিং",
      question: "ডকুমেন্টটি কি বদলে গেছে?",
      title: "আমরা document-এর চেহারা নয়, তার fingerprint-কে trust করি।",
      plain: "একটি ছোট পরিবর্তনও পুরো fingerprint বদলে দেয়।",
      intro:
        "Document-কে একটি mathematical fingerprint-এ নামিয়ে আনা হয়। একটি character, amount, বা date বদলালেই fingerprint সম্পূর্ণ বদলে যায়।",
      stageTitle: "Hash দিয়ে integrity",
      tldr: "Hashing পুরো document-কে একটি tamper-sensitive fingerprint-এ পরিণত করে।",
      summary: [
        "Hash হলো document-এর fingerprint।",
        "ছোট edit-ও একেবারে ভিন্ন result দেয়।",
        "এই fixed-length fingerprint-ই পরের ধাপে sign করা হয়।",
      ],
      bridge: "এখন fingerprint আছে। এটিকে approve করার অধিকার কার?",
    },
    {
      id: "signing",
      label: "04",
      kicker: "স্বাক্ষর",
      question: "কে এই document approve করেছে?",
      title: "Verified identity document fingerprint-এ sign করে approval দেয়।",
      plain: "Document fingerprint signer-এর private key দিয়ে lock করা হয়।",
      intro:
        "এখানেই identity আর hash একসাথে আসে। Certificate signer-কে চিহ্নিত করে, private key signing করে, আর result document-এর সাথে proof হিসেবে যুক্ত হয়।",
      stageTitle: "Identity ও hash-এর মিলন",
      tldr: "Signing-এই identity আর document integrity এক proof-এ মিলে যায়।",
      summary: [
        "শুধু private-key holder-ই signature তৈরি করতে পারে।",
        "Signature signer identity আর document integrity-কে একসাথে bind করে।",
        "সঠিক private key ছাড়া এটি বাস্তবে forge করা যায় না।",
      ],
      bridge: "Signature তৈরি হলো। এখন অন্যরা কীভাবে independently এটি check করবে?",
    },
    {
      id: "packaging",
      label: "05",
      kicker: "প্যাকেজিং",
      question: "Verifier context কীভাবে পায়?",
      title: "Document, signature, certificate একসাথে bundled হয়ে যায়।",
      plain: "Proof document-এর সাথে ভ্রমণ করলে verification সহজ হয়।",
      intro:
        "CMS / PKCS#7 style packaging signature-কে portable করে। Verifier শুধু file না, trust context-ও পায়।",
      stageTitle: "সবকিছু একসাথে",
      tldr: "Proof-এর আসল শক্তি তখনই, যখন তা document-এর সাথে ভ্রমণ করে।",
      summary: [
        "Verification-এর data document-এর সাথে travel করে।",
        "File system ছাড়িয়ে গেলেও portable trust জরুরি।",
      ],
      bridge: "এখন verifier-এর কাছে document-ও আছে, proof-ও আছে। এবার check করবে কীভাবে?",
    },
    {
      id: "verification",
      label: "06",
      kicker: "যাচাই",
      question: "আমি কি এই signature-কে trust করতে পারি?",
      title: "যে কেউ public key ব্যবহার করে independently verification করতে পারে।",
      plain: "Verification identity এবং integrity দুটোকেই পরীক্ষা করে।",
      intro:
        "একজন receiver signed document পায়, fingerprint আবার তৈরি করে, certificate-এর public key ব্যবহার করে দেখে সবকিছু মিলছে কি না।",
      stageTitle: "স্বাধীন যাচাই",
      tldr: "Verification independent: যে কেউ repeat করে একই উত্তর পেতে পারে।",
      summary: [
        "যে কেউ verify করতে পারে। Sign করতে লাগে শুধু একজনকে।",
        "Hash মিললে document intact এবং signature cryptographically valid।",
        "Document change বা wrong key verification fail করায়।",
      ],
      bridge: "Signature valid হতে পারে। কিন্তু certificate-টিকেও কি trust করবেন?",
    },
    {
      id: "trust",
      label: "07",
      kicker: "Trust Chain",
      question: "এই certificate-কে trust করব কেন?",
      title: "একটি signature যতটা trustworthy, তার পেছনের authority-ও ততটাই গুরুত্বপূর্ণ।",
      plain: "Trust শুধু signature-এ নয়। এটি trusted authority-র chain থেকে আসে।",
      intro:
        "Valid signature unknown issuer থেকেও আসতে পারে। Real trust তখনই আসে, যখন certificate chain trusted root-এ পৌঁছে এবং status এখনো good থাকে।",
      stageTitle: "Trust chain",
      tldr: "Valid হওয়াই যথেষ্ট নয়। Trust আসে authority chain থেকে।",
      summary: [
        "Certificate Authority-রা certificate issue করে এবং trust hierarchy তৈরি করে।",
        "আপনার system root-কে trust করে, তারপর chain-এর প্রতিটি link validate করে।",
        "OCSP বা CRL দেখে certificate এখনো valid আছে কি না।",
      ],
      bridge: "Trust কোনো একক feature নয়। এটি পুরো system-এর যৌথ কাজ।",
    },
    {
      id: "use-cases",
      label: "08",
      kicker: "ব্যবহারক্ষেত্র",
      question: "এতে লাভটা কোথায়?",
      title: "শেষে crypto নয়, জেতে workflow।",
      plain: "কম friction আর ভালো proof-ই business win।",
      intro:
        "Bank forms, eKYC, contracts, procurement, government approvals. Digital signature সফল হয় যখন এটি friction কমায় কিন্তু proof দুর্বল করে না।",
      stageTitle: "বাস্তব ব্যবহার",
      tldr: "সর্বোচ্চ লাভ crypto নয়, ভালো workflow আর defensible proof।",
      summary: [
        "কম courier। কম ambiguity। ভালো accountability।",
        "Trust তখন operational হয়, ceremonial নয়।",
      ],
    },
  ],
};

export const UI_COPY = {
  en: {
    appLanguage: "Application language",
    hookDoc: "Document",
    hookEyebrow: "Step 0 / Hook",
    hookQuestions: ["Who signed this?", "Was it changed?", "Can I trust the signer?"],
    hookTitleTop: "A document can look complete.",
    hookTitleBottom: "But can you trust it?",
    hookBody:
      "This document says you owe 10,000 BDT. But if someone changes it to 100,000 BDT, appearance alone will not save you.",
    doubtEyebrow: "Doubt",
    doubtTitle: "What if the amount changed after approval?",
    doubtBody:
      "The sender name can change, content can be edited, and the approved amount can be manipulated. A normal digital document is fragile until trust is built.",
    threeQuestionsEyebrow: "Three Questions",
    transformationEyebrow: "Transformation",
    transformationTitle: "Trust does not come from appearance. It is built.",
    transformationBody:
      "Scroll to see how a plain document moves through identity, hashing, signing, verification, and trust.",
    startJourney: "Start the journey",
    skipPlayground: "Skip to playground",
    currentStage: "Current Stage",
    endToEndEyebrow: "End-to-End Playground",
    endToEndTitle: "Try it yourself: hash → sign → verify → status check",
    endToEndBody:
      "This is not a production signer. It is a browser-based educational simulator designed to make the concept flow obvious.",
    closingEyebrow: "Why This Matters",
    closingTitle: "Trust is not a feature. It is a system.",
    closingBody:
      "Identity, integrity, signature, verification, and trust chain work together. When they line up, the document becomes understandable, checkable, and defensible.",
    bangladeshCca: "Bangladesh CCA",
    backToJourney: "Back to journey",
    documentDiveSummary: "Why a plain document is not enough",
    packagingDiveSummary: "Inspect CMS / PKCS#7 bundle",
    useCaseDiveSummary: "Map the real workflow",
    documentDiveLines: [
      "Document: Board Approval.pdf",
      "Status: content exists",
      "Status: authenticity not proven",
    ],
    documentDiveBody:
      "A document can be readable, shareable, and even approved in conversation, while still lacking cryptographic proof of origin and integrity.",
    packagingItems: ["Document bytes", "Signature value", "Signer certificate", "Chain / metadata"],
    packagingBody:
      "Packaging means the verifier does not need to guess which certificate or metadata belongs with the signature. Trust material travels with the file.",
    useCaseRail: ["Banking forms", "eKYC consent", "Contracts", "Government approvals", "ADSS / CSC / HSM flows"],
    useCaseChain: ["User / Portal", "CSC / ADSS", "HSM Signer", "OCSP / Verifier"],
    useCaseBody:
      "In real deployments, the crypto matters because it removes business ambiguity. Less courier, less paper routing, better proof, cleaner audit.",
    endToEndButtons: {
      sign: "Generate signature",
      verify: "Verify signature",
    },
    endToEndOutput: {
      hash: "Hash",
      signature: "Signature",
      noSignature: "No signature yet",
      pending: "Verification pending",
      valid: "Signature valid",
      invalid: "Signature invalid",
    },
  },
  bn: {
    appLanguage: "অ্যাপের ভাষা",
    hookDoc: "ডকুমেন্ট",
    hookEyebrow: "ধাপ ০ / প্রশ্ন",
    hookQuestions: ["কে এটি sign করেছে?", "এটি কি বদলেছে?", "signer-কে কি trust করা যায়?"],
    hookTitleTop: "একটি document দেখতে সম্পূর্ণ লাগতে পারে।",
    hookTitleBottom: "কিন্তু আপনি কি এটিকে trust করতে পারবেন?",
    hookBody:
      "এই document-এ লেখা আছে আপনি 10,000 BDT দেন। কিন্তু কেউ যদি এটিকে 100,000 BDT করে দেয়, শুধু চেহারা দেখে তা বুঝবেন কীভাবে?",
    doubtEyebrow: "সন্দেহ",
    doubtTitle: "Approval-এর পর amount বদলে গেলে?",
    doubtBody:
      "Sender name বদলাতে পারে, content edit হতে পারে, approved amount manipulate হতে পারে। Trust তৈরি হওয়ার আগে একটি সাধারণ digital document ভঙ্গুর।",
    threeQuestionsEyebrow: "তিনটি প্রশ্ন",
    transformationEyebrow: "রূপান্তর",
    transformationTitle: "Trust চেহারা থেকে আসে না। এটি তৈরি হয়।",
    transformationBody:
      "Scroll করে দেখুন কীভাবে একটি plain document identity, hashing, signing, verification, আর trust-এর মধ্য দিয়ে এগোয়।",
    startJourney: "যাত্রা শুরু করুন",
    skipPlayground: "সরাসরি playground-এ যান",
    currentStage: "বর্তমান ধাপ",
    endToEndEyebrow: "সম্পূর্ণ Playground",
    endToEndTitle: "নিজে করে দেখুন: hash → sign → verify → status check",
    endToEndBody:
      "এটি production signer নয়। এটি browser-based educational simulator, যাতে পুরো concept flow সহজে বোঝা যায়।",
    closingEyebrow: "এটি কেন গুরুত্বপূর্ণ",
    closingTitle: "Trust কোনো feature নয়। এটি একটি system।",
    closingBody:
      "Identity, integrity, signature, verification, আর trust chain একসাথে কাজ করলে document শুধু signed থাকে না। এটি বোঝা যায়, যাচাই করা যায়, এবং defensible হয়।",
    bangladeshCca: "বাংলাদেশ CCA",
    backToJourney: "আবার যাত্রায় ফিরুন",
    documentDiveSummary: "কেন plain document যথেষ্ট নয়",
    packagingDiveSummary: "CMS / PKCS#7 bundle দেখুন",
    useCaseDiveSummary: "বাস্তব workflow map",
    documentDiveLines: [
      "Document: Board Approval.pdf",
      "Status: content exists",
      "Status: authenticity not proven",
    ],
    documentDiveBody:
      "একটি document readable, shareable, এমনকি কথায় approved হলেও cryptographic proof of origin আর integrity ছাড়া untrusted থাকতে পারে।",
    packagingItems: ["Document bytes", "Signature value", "Signer certificate", "Chain / metadata"],
    packagingBody:
      "Packaging-এর ফলে verifier-কে guess করতে হয় না কোন certificate বা metadata এই signature-এর সাথে সম্পর্কিত। Trust material file-এর সাথে ভ্রমণ করে।",
    useCaseRail: ["Banking forms", "eKYC consent", "Contracts", "Government approvals", "ADSS / CSC / HSM flows"],
    useCaseChain: ["User / Portal", "CSC / ADSS", "HSM Signer", "OCSP / Verifier"],
    useCaseBody:
      "বাস্তব deployment-এ crypto গুরুত্বপূর্ণ কারণ এটি business ambiguity কমায়। কম courier, কম paper routing, ভালো proof, cleaner audit.",
    endToEndButtons: {
      sign: "Signature তৈরি করুন",
      verify: "Signature যাচাই করুন",
    },
    endToEndOutput: {
      hash: "হ্যাশ",
      signature: "Signature",
      noSignature: "এখনো signature নেই",
      pending: "Verification বাকি",
      valid: "Signature valid",
      invalid: "Signature invalid",
    },
  },
};

export function getInitialLanguage() {
  if (typeof window === "undefined") {
    return "en";
  }

  const stored = window.localStorage.getItem(LANG_STORAGE_KEY);
  if (stored === "en" || stored === "bn") {
    return stored;
  }

  return window.navigator.language?.toLowerCase().startsWith("bn") ? "bn" : "en";
}
