import "./PrivacyPolicy.css";

const sections = [
  {
    title: "Information we collect",
    paragraphs: [
      "Alchemize Technologies may receive information you choose to provide, such as your name, email address, company details, and messages submitted through forms or support channels.",
      "When you use the site, basic technical information such as browser type, device information, and pages visited may be processed to operate, protect, and improve the experience.",
    ],
  },
  {
    title: "How we use information",
    paragraphs: [
      "We use information to provide requested features, respond to questions, maintain account and onboarding flows, protect the service, and understand how the site is used.",
      "We do not use information for a purpose that is unrelated to the context in which it was provided without giving an appropriate notice or obtaining consent where required.",
    ],
  },
  {
    title: "Cookies and local storage",
    paragraphs: [
      "The site may use browser storage to remember preferences or support features. You can clear site data in your browser settings. Blocking storage may affect some functionality.",
      "Where optional analytics or advertising cookies are used, we will provide controls and obtain consent when applicable law requires it.",
    ],
  },
  {
    title: "Sharing and service providers",
    paragraphs: [
      "Information may be shared with service providers that help operate the site, deliver requested services, or protect against abuse. Those providers should process information only for the services they provide to us.",
      "We may also disclose information when required by law or when reasonably necessary to protect users, the public, or our rights.",
    ],
  },
  {
    title: "Retention and security",
    paragraphs: [
      "We keep information for only as long as it is needed for the purposes described here, unless a longer period is required by law or is needed to resolve a dispute or protect the service.",
      "We use reasonable administrative and technical safeguards. No method of storage or transmission can be guaranteed completely secure.",
    ],
  },
  {
    title: "Your choices and rights",
    paragraphs: [
      "Depending on where you live, you may have rights to access, correct, delete, restrict, or receive a copy of personal information, and to object to certain processing. You may also withdraw consent where processing relies on consent.",
      "To ask a privacy question or make a request, use our Contact page. We may need to verify your identity before fulfilling a request.",
    ],
  },
  {
    title: "Children’s privacy",
    paragraphs: [
      "Our site is intended for business users and is not designed for children. We do not knowingly collect personal information from children where doing so is prohibited by law.",
    ],
  },
  {
    title: "Changes to this policy",
    paragraphs: [
      "We may update this policy as the site or our practices change. The date at the top indicates when this page was last updated.",
    ],
  },
];

export default function PrivacyPolicy() {
  return (
    <main className="privacy-page">
      <section className="privacy-hero">
        <span>ALCHEMIZE TECHNOLOGIES</span>
        <h1>Privacy Policy</h1>
        <p>How we handle information when you use our website and developer tools.</p>
        <small>Last updated: December 17, 2026</small>
      </section>

      <div className="privacy-layout">
        <aside className="privacy-summary">
          <strong>Your privacy matters</strong>
          <p>This policy describes the information practices for this website and its local account and developer experiences.</p>
          <a href="/contact">Contact us</a>
        </aside>

        <article className="privacy-content">
          <p className="privacy-intro">
            This Privacy Policy explains what information may be collected, how it may be used, and the choices available to you. Some features in this site are previews; their data handling depends on the services connected to them.
          </p>
          {sections.map((section, index) => (
            <section key={section.title} id={`privacy-section-${index}`}>
              <h2>{section.title}</h2>
              {section.paragraphs.map((paragraph) => <p key={paragraph}>{paragraph}</p>)}
            </section>
          ))}
          <div className="privacy-contact">
            <h2>Questions about privacy?</h2>
            <p>Send us a message and include the request you would like us to review.</p>
            <a href="/contact">Go to Contact</a>
          </div>
        </article>
      </div>
    </main>
  );
}
