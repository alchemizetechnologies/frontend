import { lazy, Suspense, useEffect, useState } from "react";
import "./DeveloperDocsHome.css";
import GetStarted from "./GettingStartedThemes";
import { askDocsAssistant } from "./assistantApi";

const AppsDocs = lazy(() => import("./AppsDocs"));

const features = [
  [
    "Get Data In and Out of alchemizetechnologies",
    "Easily migrate data in and out of alchemizetechnologies using modern APIs and data tools.",
    ["Import/Export data", "Custom channels", "CRM object sync"],
  ],
  [
    "Visualize Data in alchemizetechnologies",
    "Add custom UI elements (like CRM cards) to display your data right inside of alchemizetechnologies.",
    ["Custom cards", "App settings page", "Custom calling extensions"],
  ],
  [
    "Act on Data in alchemizetechnologies",
    "Automate actions, trigger workflows, and extend alchemizetechnologies logic to fit your business.",
    ["Custom coded workflows", "Custom action builder", "Gated website content", "Conversations API"],
  ],
];

const resources = [
  ["♧", "Get Started", "Create your first app or template in minutes"],
  ["▤", "Platform Overview", "Get to know alchemizetechnologies’s development platform and tools"],
  ["‹/›", "API Reference", "Integrate with alchemizetechnologies’s APIs"],
  ["◷", "Developer Changelog", "Learn about new changes and releases"],
  ["▷", "alchemizetechnologies Developers Channel", "Explore educational developer content"],
  ["♧", "alchemizetechnologies Community", "Join the alchemizetechnologies Community"],
];

const commands = {
  npm: "npm install -g @hubspot/cli && hs init",
  yarn: "yarn global add @hubspot/cli && hs init",
  pnpm: "pnpm add -g @hubspot/cli && hs init",
  ruby: "npm install -g @hubspot/cli && hs init",
};

const tabs = ["Home", "Get Started", "Apps", "CMS", "APIs", "Developer Tooling", "Build with AI"];
const sectionRoutes = {
  CMS: "/developer/cms-docs",
  APIs: "/developer/api-reference",
  "API Reference": "/developer/api-reference",
  "Developer Tooling": "/developer?page=tooling-cli",
  "Build with AI": "/developer/build-with-ai?doc=introduction",
};
const topics = [
  ...tabs.slice(1),
  ...features.flatMap((feature) => feature[2]),
  ...resources.map((resource) => resource[1]),
  "Privacy Policy",
  "Security",
  "Website Accessibility",
];

export default function DeveloperDocsHome({
  onNavigate,
  onChangelog,
  onBack,
  onLogin,
  onSignup,
}) {
  const [pkg, setPkg] = useState("npm");
  const [modal, setModal] = useState("");
  const [query, setQuery] = useState("");
  const [page, setPage] = useState("Home");
  const [copied, setCopied] = useState("");
  const [answer, setAnswer] = useState("");
  const [busy, setBusy] = useState(false);

  const go = (target) => {
    setModal("");
    setQuery("");
    setAnswer("");
    if (Object.hasOwn(sectionRoutes, target) && (target === "CMS" || !onNavigate)) {
      window.location.assign(sectionRoutes[target]);
      return;
    }
    if (target === "Developer Changelog" && onChangelog) return onChangelog();
    if (target === "Platform Overview" && onBack) return onBack();
    if (target === "Log In" && onLogin) return onLogin();
    if (target === "Sign up" && onSignup) return onSignup();
    if (target !== "Home" && onNavigate) {
      onNavigate(target);
      return;
    }
    setPage(target);
    window.scrollTo(0, 0);
  };

  useEffect(() => {
    const handleKeyDown = (event) => {
      if ((event.ctrlKey || event.metaKey) && ["k", "i"].includes(event.key.toLowerCase())) {
        event.preventDefault();
        setModal(event.key.toLowerCase() === "k" ? "Search" : "Ask Assistant");
      }
      if (event.key === "Escape") setModal("");
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, []);

  const copy = async (value) => {
    try {
      await navigator.clipboard.writeText(value);
      setCopied(value);
    } catch {
      setCopied("Copy unavailable");
    }
  };

  const ask = async (event) => {
    event.preventDefault();
    if (!query.trim() || busy) return;
    setBusy(true);
    setAnswer("");
    try {
      setAnswer(await askDocsAssistant(query, JSON.stringify({ features, resources, commands })));
    } catch (error) {
      setAnswer(error instanceof Error ? `Assistant unavailable: ${error.message}` : "Assistant unavailable.");
    } finally {
      setBusy(false);
    }
  };

  const code = (value, first) => (
    <div className="d10-code">
      <div className="d10-codebar">
        {first
          ? Object.keys(commands).map((key) => (
              <button
                key={key}
                className={pkg === key ? "selected" : ""}
                onClick={() => setPkg(key)}
              >
                {key}
              </button>
            ))
          : <button className="selected" onClick={() => go("Get Started")}>Build your first project</button>}
        <span />
        <button title="Copy command" onClick={() => copy(value)}>{copied === value ? "✓" : "▢"}</button>
        <button title="Ask assistant" onClick={() => { setQuery(value); setModal("Ask Assistant"); }}>✧</button>
      </div>
      <pre>{value}</pre>
      {first && pkg === "ruby" && <small>Node.js and npm are required for this CLI.</small>}
    </div>
  );

  if (page === "Get Started") {
    return <GetStarted initialPage="Introduction" onBack={() => setPage("Home")} onNavigate={(target) => go(target)} />;
  }

  if (page === "Apps") {
    return (
      <Suspense fallback={<main className="d10-topic">Loading documentation…</main>}>
        <AppsDocs
          initialPage="Overview"
          onNavigate={(target) => go(target === "Changelog" ? "Developer Changelog" : target)}
          onAsk={(question) => askDocsAssistant(question, "Developer Apps documentation")}
        />
      </Suspense>
    );
  }

  return (
    <div className="d10">
      <header>
        <div className="d10-top">
          <button className="d10-brand" onClick={() => go("Home")}><b>alchemizetechnologies</b> Developers</button>
          <div className="d10-search">
            <button onClick={() => setModal("Search")}>⌕ &nbsp;Search... <kbd>Ctrl K</kbd></button>
            <button onClick={() => setModal("Ask Assistant")}>✧ &nbsp;Ask Assistant <kbd>Ctrl I</kbd></button>
          </div>
          <div className="d10-links">
            <button onClick={() => go("Developer Changelog")}>Changelog</button>
            <button onClick={() => go("Log In")}>Log In</button>
            <button onClick={() => go("Sign up")}>Sign up ›</button>
          </div>
        </div>
        <nav>
          {tabs.map((tab) => (
            <button
              key={tab}
              className={page === tab ? "selected" : ""}
              onClick={() => go(tab)}
            >
              {tab}
            </button>
          ))}
        </nav>
      </header>

      {page === "Home" ? (
        <>
          <section className="d10-hero">
            <h1>Bring Productivity To Life<br />Through Code</h1>
            <button onClick={() => setModal("Search")}>✦ &nbsp; Search or ask...</button>
          </section>
          <main>
            <p className="d10-intro">
              Welcome to the alchemizetechnologies Developer Documentation. Build custom CRM and
              data-driven website experiences on alchemizetechnologies. Follow the steps below to get
              started, or jump directly into a quickstart that fits your build.
            </p>
            <div className="d10-setup">
              <details open>
                <summary>♧ &nbsp; Get Started</summary>
                <ol>
                  <li>Install the alchemizetechnologies CLI globally</li>
                  <li>Authorize your alchemizetechnologies account</li>
                  <li>Start building</li>
                </ol>
              </details>
              <div>{code(commands[pkg], true)}{code("hs get-started", false)}</div>
            </div>
            <div className="d10-features">
              {features.map(([title, description, links]) => (
                <article key={title}>
                  <div className="d10-art" aria-hidden="true" />
                  <h2>{title}</h2>
                  <p>{description}</p>
                  <ul>
                    {links.map((link) => (
                      <li key={link}><button onClick={() => go(link)}>{link}</button></li>
                    ))}
                  </ul>
                </article>
              ))}
            </div>
            <h2 className="d10-resource-title">Resources</h2>
            <div className="d10-resources">
              {resources.map(([icon, title, description]) => (
                <button key={title} onClick={() => go(title)}>
                  <span>{icon}</span>
                  <strong>{title}</strong>
                  <p>{description}</p>
                </button>
              ))}
            </div>
          </main>
        </>
      ) : (
        <main className="d10-topic">
          <button onClick={() => go("Home")}>← Home</button>
          <h1>{page}</h1>
          <p>
            {resources.find((resource) => resource[1] === page)?.[2]
              || "This local documentation section is ready to connect to your existing page."}
          </p>
          {page === "Get Started" && code(commands[pkg], true)}
        </main>
      )}

      <footer>
        <strong>alchemizetechnologies Developers</strong>
        <p>Copyright © 2026 alchemizetechnologies</p>
        <div>
          {["Privacy Policy", "Security", "Website Accessibility", "Manage Cookies"].map((item) => (
            <button key={item} onClick={() => item === "Manage Cookies" ? setModal(item) : go(item)}>
              {item}
            </button>
          ))}
        </div>
      </footer>
      {modal && (
        <div className="d10-overlay" onClick={() => setModal("")}>
          <section role="dialog" aria-modal="true" aria-label={modal} onClick={(event) => event.stopPropagation()}>
            <button className="d10-close" onClick={() => setModal("")}>×</button>
            <h2>{modal}</h2>
            {modal === "Manage Cookies" ? (
              <>
                <p>This preview uses no optional tracking cookies.</p>
                <button onClick={() => setModal("")}>Save preferences</button>
              </>
            ) : (
              <>
                <form onSubmit={ask}>
                  <input
                    autoFocus
                    placeholder="Search or ask..."
                    value={query}
                    onChange={(event) => setQuery(event.target.value)}
                  />
                  <button disabled={busy || !query.trim()}>{busy ? "Loading…" : "Ask AI"}</button>
                </form>
                {modal === "Search" && (
                  <div className="d10-results">
                    {[...new Set(topics)]
                      .filter((topic) => topic.toLowerCase().includes(query.toLowerCase()))
                      .map((topic) => (
                        <button key={topic} onClick={() => go(topic)}>{topic} →</button>
                      ))}
                  </div>
                )}
                {answer && <p>{answer}</p>}
              </>
            )}
          </section>
        </div>
      )}
    </div>
  );
}
