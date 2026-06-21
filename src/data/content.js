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
      title: "Who is Rahim Uddin?",
      plain: "Before we trust the loan file, we trust the verified person behind it.",
      intro:
        "Rahim Uddin is a small business owner applying for a 500,000 BDT loan. Before Ayesha Khan can approve anything, Rahim's NID and eKYC must be checked and bound to a certificate.",
      stageTitle: "Identity to Key Pair",
      tldr: "You cannot trust a signature until you trust who owns it.",
      scenePrompt:
        "Look at the scene: Rahim moves from person to verified identity, then into a certificate and key pair.",
      summary: [
        "A signature means nothing if you cannot trust who owns it.",
        "Rahim's identity must be verified through NID, eKYC, and authority checks.",
        "The certificate carries the public key. The private key stays with the signer.",
      ],
      bridge: "We now know who can sign. But how do we protect the document itself?",
    },
    {
      id: "document",
      label: "02",
      kicker: "Document",
      question: "What exactly are we trying to trust?",
      title: "The paper is fragile.",
      plain: "A PDF is just a file until it is protected.",
      intro:
        "Rahim's loan approval letter looks official. But until it is signed, it is as fragile as a pencil drawing that someone can erase, rewrite, or inflate.",
      stageTitle: "A document appears",
      tldr: "A readable document is not the same thing as a trustworthy one.",
      scenePrompt:
        "Look at the scene: the loan paper appears first, but nothing in it proves it is safe yet.",
      summary: [
        "A document can move fast and still remain untrusted.",
        "The loan amount, borrower name, or approval note can all be changed.",
      ],
      bridge: "The document exists. Now we need a way to detect even the smallest change.",
    },
    {
      id: "hashing",
      label: "03",
      kicker: "Hashing",
      question: "Has this document been changed?",
      title: "The digital DNA.",
      plain: "Hashing creates a digital wax seal that breaks if even one detail changes.",
      intro:
        "The whole loan document is reduced to a unique digital wax seal. If an attacker changes 500,000 to 900,000, the seal breaks instantly and the fingerprint becomes completely different.",
      stageTitle: "Integrity through hashing",
      tldr: "Hashing turns the whole document into one tamper-sensitive fingerprint.",
      scenePrompt:
        "Look at the scene: the same document splits, reforms, and its 64-character fingerprint turns into a visibly different result.",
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
      title: "Ayesha's approval becomes proof.",
      plain: "The document fingerprint is locked with the approver's private key.",
      intro:
        "Identity and hash meet here. Ayesha Khan approves Rahim's loan by using her private key, a personal stamp locked inside a vault-like device such as an HSM or smart card.",
      stageTitle: "Identity meets hash",
      tldr: "Signing is the moment identity and document integrity become one proof.",
      scenePrompt:
        "Look at the scene: identity and fingerprint converge, the vault opens, and the signature blob is created in the center.",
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
      title: "The digital envelope.",
      plain: "The document and its proof travel together like a sealed digital envelope.",
      intro:
        "A signature is useless if nobody can verify it later. Packaging keeps the document, certificate, and signature bundled so they can move safely across the internet together.",
      stageTitle: "Everything gets bundled",
      tldr: "Proof becomes useful when it travels with the document.",
      scenePrompt:
        "Look at the scene: the document, signature, and certificate are folded into one verification-ready bundle.",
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
      scenePrompt:
        "Look at the scene: the receiver compares the recomputed hash and the signature hash side by side until the result becomes valid or invalid.",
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
      title: "Why trust the issuer?",
      plain: "Trust comes from the chain behind the certificate, not from the signature alone.",
      intro:
        "A valid signature can still come from an unknown issuer. Real trust appears only when the certificate chain reaches a trusted root, such as the Bangladesh CCA ecosystem, and the certificate status is still good.",
      stageTitle: "Trust chain",
      tldr: "Valid is not enough. Trust depends on the authority chain behind the certificate.",
      scenePrompt:
        "Look at the scene: the chain rises from user to intermediate to root, then an OCSP check decides whether trust is still alive.",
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
      title: "Trust at the speed of a click.",
      plain: "The real business win is faster action with stronger proof.",
      intro:
        "Bank eKYC, e-GP procurement, land records, contracts, and government approvals all benefit when trust moves at digital speed without losing defensible proof.",
      stageTitle: "Real world",
      tldr: "The real win is better workflow with stronger proof.",
      scenePrompt:
        "Look at the scene: the crypto stack turns into real workflows where courier delays disappear and proof still holds.",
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
      title: "রহিম উদ্দিন কে?",
      plain: "Loan file-কে trust করার আগে মানুষটিকে trust করতে হয়।",
      intro:
        "রহিম উদ্দিন 500,000 BDT ঋণের জন্য আবেদন করেছে। আয়েশা খান approve করার আগে Rahim-এর NID, eKYC, আর authority check হয়ে certificate-এ bind হতে হবে।",
      stageTitle: "Identity থেকে Key Pair",
      tldr: "Signature trust করার আগে signer-এর identity trust করতে হবে।",
      scenePrompt:
        "দৃশ্যটি দেখুন: Rahim মানুষ থেকে verified identity, তারপর certificate আর key pair-এ রূপ নেয়।",
      summary: [
        "Signature-এর মালিক কে, তা জানা না থাকলে signature-এর অর্থ নেই।",
        "Rahim-এর identity NID, eKYC, আর authority check-এর মাধ্যমে verify হতে হয়।",
        "Certificate public key বহন করে। Private key থাকে signer-এর কাছে।",
      ],
      bridge: "এখন আমরা জানি কে sign করতে পারে। কিন্তু document-টাকেই কীভাবে সুরক্ষিত করব?",
    },
    {
      id: "document",
      label: "02",
      kicker: "ডকুমেন্ট",
      question: "কোন জিনিসটাকে trust করতে হবে?",
      title: "কাগজটি ভঙ্গুর।",
      plain: "Protect না করা পর্যন্ত PDF শুধু একটি file।",
      intro:
        "রহিমের loan approval letter দেখতে official। কিন্তু sign না হওয়া পর্যন্ত এটি pencil drawing-এর মতো ভঙ্গুর, যেটি কেউ মুছে বা বদলে দিতে পারে।",
      stageTitle: "ডকুমেন্টের উপস্থিতি",
      tldr: "Readable document আর trustworthy document এক জিনিস নয়।",
      scenePrompt:
        "দৃশ্যটি দেখুন: loan paper দেখা যাচ্ছে, কিন্তু কোনো proof এখনো এটিকে safe বানায়নি।",
      summary: [
        "Document দ্রুত ছড়াতে পারে, তবু untrusted থাকতে পারে।",
        "Loan amount, borrower name, বা approval note বদলে যেতে পারে।",
      ],
      bridge: "Document আছে। এখন এমন একটি উপায় চাই, যা ক্ষুদ্রতম পরিবর্তনও ধরে ফেলবে।",
    },
    {
      id: "hashing",
      label: "03",
      kicker: "হ্যাশিং",
      question: "ডকুমেন্টটি কি বদলে গেছে?",
      title: "ডিজিটাল DNA।",
      plain: "Hashing একটি digital wax seal তৈরি করে, যা একটুখানি বদলালেও ভেঙে যায়।",
      intro:
        "পুরো loan document-কে একটি unique digital wax seal-এ নামিয়ে আনা হয়। কেউ যদি 500,000-কে 900,000 করে, seal সঙ্গে সঙ্গে ভেঙে যায় আর fingerprint সম্পূর্ণ বদলে যায়।",
      stageTitle: "Hash দিয়ে integrity",
      tldr: "Hashing পুরো document-কে একটি tamper-sensitive fingerprint-এ পরিণত করে।",
      scenePrompt:
        "দৃশ্যটি দেখুন: একই document split হয়ে 64-character fingerprint-এ যায়, তারপর রঙ বদলে ভিন্ন হয়ে যায়।",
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
      title: "আয়েশার approval-ই proof হয়ে যায়।",
      plain: "Approver-এর private key document fingerprint-কে lock করে।",
      intro:
        "এখানেই identity আর hash মিলে যায়। আয়েশা খান তার private key ব্যবহার করে রহিমের loan approve করে, যেন একটি personal stamp vault-এর ভিতর থেকে বের হয়ে এসেছে।",
      stageTitle: "Identity ও hash-এর মিলন",
      tldr: "Signing-এই identity আর document integrity এক proof-এ মিলে যায়।",
      scenePrompt:
        "দৃশ্যটি দেখুন: identity আর fingerprint একত্র হয়, vault খুলে যায়, আর signature blob কেন্দ্রে তৈরি হয়।",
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
      title: "ডিজিটাল খাম।",
      plain: "Document আর proof একসাথে sealed digital envelope-এর মতো চলে।",
      intro:
        "Signature useless যদি পরে verify করা না যায়। Packaging document, certificate, আর signature-কে একসাথে bundle করে যাতে সেগুলো internet-এ safe ভাবে ভ্রমণ করতে পারে।",
      stageTitle: "সবকিছু একসাথে",
      tldr: "Proof-এর আসল শক্তি তখনই, যখন তা document-এর সাথে ভ্রমণ করে।",
      scenePrompt:
        "দৃশ্যটি দেখুন: document, signature, আর certificate এক verification-ready bundle-এ ঢুকে যায়।",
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
      scenePrompt:
        "দৃশ্যটি দেখুন: receiver recomputed hash আর signature hash পাশাপাশি মিলিয়ে valid বা invalid ফল বের করে।",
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
      title: "Issuer-কে trust করবেন কেন?",
      plain: "Trust শুধু signature-এ নয়, certificate chain-এ।",
      intro:
        "Valid signature unknown issuer থেকেও আসতে পারে। Real trust তখনই আসে, যখন certificate chain trusted root-এ পৌঁছে, যেমন Bangladesh CCA ecosystem, আর status এখনো good থাকে।",
      stageTitle: "Trust chain",
      tldr: "Valid হওয়াই যথেষ্ট নয়। Trust আসে authority chain থেকে।",
      scenePrompt:
        "দৃশ্যটি দেখুন: chain user থেকে intermediate হয়ে root পর্যন্ত ওঠে, তারপর OCSP check বলে দেয় trust এখনো alive কি না।",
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
      title: "একটি click-এর গতিতে trust।",
      plain: "Business win আসে দ্রুত action আর শক্তিশালী proof থেকে।",
      intro:
        "Bank eKYC, e-GP procurement, land records, contracts, আর government approvals-এ trust digital speed-এ চলতে পারে, proof দুর্বল না করেই।",
      stageTitle: "বাস্তব ব্যবহার",
      tldr: "সর্বোচ্চ লাভ crypto নয়, ভালো workflow আর defensible proof।",
      scenePrompt:
        "দৃশ্যটি দেখুন: crypto stack বাস্তব workflow-এ রূপ নেয়, যেখানে courier delay নেই কিন্তু proof টিকে থাকে।",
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
    hookWarning: "Tamper risk",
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
    bridgeLabel: "Bridge",
    demoLabel: "Interactive demo",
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
    useCaseRail: ["Bank eKYC", "e-GP procurement", "Land records (Khatian)", "Contracts", "Government approvals"],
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
    scenes: {
      identityLabels: ["Signer", "Doubt", "Verification", "Certificate", "Keys"],
      identityText: [
        "Every signature comes from someone.",
        "But how do you know who they really are?",
        "Identity must be verified.",
        "Real-world identity to digitally confirmed",
        "Kept secret",
        "Shared widely",
        "A key pair is created.",
        "Now we know who can sign."
      ],
      signingLabels: ["Identity", "Fingerprint", "Private key", "Signature", "Attached"],
      signingText: [
        "Approver identity",
        "Manager certificate + public key",
        "We now have the approver's verified identity.",
        "And we have the document fingerprint.",
        "Personal Stamp & Vault",
        "Only the owner controls the private key.",
        "The fingerprint is signed using the private key.",
        "The signature attaches to the document and proves both.",
        "Wrong key or changed file → invalid",
        "Now anyone can verify it"
      ],
      trustLabels: ["Doubt", "CA", "Chain", "Root", "Status"],
      trustText: [
        "Issuer: Unknown",
        "The signature is valid, but do you trust who issued it?",
        "Trusted CA issues certificates",
        "Identity is vouched for by an issuer",
        "Certificates are issued by trusted authorities.",
        "User Certificate",
        "Intermediate CA",
        "Trust is built as a chain.",
        "Passport Hierarchy",
        "Root authorities are trusted by your system.",
        "User",
        "Intermediate",
        "Chain verified",
        "The system validates each link and checks revocation status.",
        "Now the document is truly trusted"
      ]
    }
  },
  bn: {
    appLanguage: "অ্যাপের ভাষা",
    hookDoc: "ডকুমেন্ট",
    hookEyebrow: "ধাপ ০ / প্রশ্ন",
    hookQuestions: ["কে এটি sign করেছে?", "এটি কি বদলেছে?", "signer-কে কি trust করা যায়?"],
    hookWarning: "জালিয়াতির ঝুঁকি",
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
    bridgeLabel: "সংযোগ",
    demoLabel: "ইন্টারঅ্যাকটিভ ডেমো",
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
    useCaseRail: ["Bank eKYC", "e-GP procurement", "Land records (Khatian)", "Contracts", "Government approvals"],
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
    scenes: {
      identityLabels: ["Signer", "সন্দেহ", "যাচাই", "Certificate", "Keys"],
      identityText: [
        "প্রতিটি signature কারও না কারও থেকে আসে।",
        "কিন্তু আপনি কীভাবে জানবেন তিনি আসলে কে?",
        "Identity অবশ্যই verify হতে হবে।",
        "বাস্তব identity থেকে digitally confirmed অবস্থা",
        "গোপন রাখা হয়",
        "সবার সাথে ভাগ করা যায়",
        "একটি key pair তৈরি হয়।",
        "এখন আমরা জানি কে sign করতে পারে।"
      ],
      signingLabels: ["Identity", "Fingerprint", "Private key", "Signature", "Attached"],
      signingText: [
        "অনুমোদনকারীর পরিচয়",
        "Manager certificate + public key",
        "এখন approver-এর verified identity উপস্থিত।",
        "এবং document fingerprint-ও আছে।",
        "Personal Stamp & Vault",
        "শুধু owner-ই private key নিয়ন্ত্রণ করে।",
        "Fingerprint private key দিয়ে sign করা হয়।",
        "Signature document-এর সাথে যুক্ত হয় এবং দুটোই প্রমাণ করে।",
        "ভুল key বা বদলে যাওয়া file → invalid",
        "এখন যে কেউ এটি verify করতে পারে"
      ],
      trustLabels: ["সন্দেহ", "CA", "Chain", "Root", "Status"],
      trustText: [
        "ইস্যুয়ার: অজানা",
        "Signature valid, কিন্তু issuer-কে trust করবেন?",
        "Trusted CA certificate issue করে",
        "Issuer identity-র জন্য vouch করে",
        "Certificate trusted authority issue করে।",
        "User Cert",
        "Intermediate",
        "Trust chain আকারে তৈরি হয়।",
        "Passport Hierarchy",
        "System root authority-কে trust করে।",
        "User",
        "Intermediate",
        "Chain verified",
        "System chain validate করে, তারপর revocation status check করে।",
        "এখন document-টি সত্যিকারের trusted"
      ]
    }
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
