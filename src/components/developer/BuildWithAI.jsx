
import { useState, useEffect, useRef } from "react";
import { useSearchParams } from "react-router-dom";
import { groups, aiDocs } from "./BuildWithAIData.js";
import "./BuildWithAI.css";
import DeveloperHeader from "./DeveloperHeader.jsx";

const ids = groups.flatMap((group) => group.ids);
const emptySections = [];

const slug = (text) =>
  text.toLowerCase().replace(/[^a-z0-9]+/g, "-");

function Code({ value }) {
  const [copied, setCopied] = useState(false);

  const copyCode = async () => {
    try {
      await navigator.clipboard.writeText(value);
      setCopied(true);

      setTimeout(() => {
        setCopied(false);
      }, 2000);
    } catch {
      setCopied(false);
    }
  };

  return (
    <div className="bai-code">
      <button type="button" onClick={copyCode}>
        {copied ? "Copied" : "Copy code"}
      </button>

      <pre>{value}</pre>
    </div>
  );
}

export default function BuildWithAI() {
  const [params, setParams] = useSearchParams();

  const requestedId = params.get("doc");

  const id = ids.includes(requestedId)
    ? requestedId
    : "introduction";

  const doc = aiDocs[id];
  const currentIndex = ids.indexOf(id);

  const searchRef = useRef(null);

  const [search, setSearch] = useState("");
  const [best, setBest] = useState(true);
  const [dark, setDark] = useState(false);
  const [vote, setVote] = useState("");
  const [question, setQuestion] = useState("");
  const [answer, setAnswer] = useState("");
  const [active, setActive] = useState(() =>
    doc?.sections?.[0] ? slug(doc.sections[0].title) : ""
  );

  const currentGroup = groups.find((group) =>
    group.ids.includes(id)
  );

  const sections = doc?.sections || emptySections;

  const go = (pageId) => {
    if (!aiDocs[pageId]) return;

    setParams({ doc: pageId });
    setSearch("");
    setQuestion("");
    setAnswer("");
    setVote("");
    setActive(aiDocs[pageId].sections?.[0] ? slug(aiDocs[pageId].sections[0].title) : "");

    if (groups.find((group) => group.ids.includes(pageId))?.title === "Best Practices") {
      setBest(true);
    }

  };

  useEffect(() => {
    window.scrollTo({
      top: 0,
      behavior: "instant",
    });
  }, [id, doc, currentGroup]);

  // Active section tracking
  useEffect(() => {
    const handleScroll = () => {
      const visibleSections = sections.filter(
        (section) => {
          const element = document.getElementById(
            "bai-" + slug(section.title)
          );

          return (
            element &&
            element.getBoundingClientRect().top < 220
          );
        }
      );

      if (visibleSections.length) {
        const lastSection =
          visibleSections[visibleSections.length - 1];

        setActive(slug(lastSection.title));
      }
    };

    window.addEventListener("scroll", handleScroll, {
      passive: true,
    });

    return () =>
      window.removeEventListener("scroll", handleScroll);
  }, [sections]);

  // Search keyboard shortcut
  useEffect(() => {
    const handleKeyboard = (event) => {
      if (
        (event.ctrlKey || event.metaKey) &&
        event.key.toLowerCase() === "k"
      ) {
        event.preventDefault();
        searchRef.current?.focus();
      }

      if (event.key === "Escape") {
        setSearch("");
        searchRef.current?.blur();
      }
    };

    window.addEventListener("keydown", handleKeyboard);

    return () =>
      window.removeEventListener(
        "keydown",
        handleKeyboard
      );
  }, []);

  const searchResults = ids.filter((pageId) => {
    const page = aiDocs[pageId];

    if (!page) return false;

    const content = [
      page.title,
      page.description,
      JSON.stringify(page.sections),
    ]
      .join(" ")
      .toLowerCase();

    return content.includes(
      search.trim().toLowerCase()
    );
  });

  const scrollToSection = (event, title) => {
    event.preventDefault();

    const sectionId = slug(title);

    setActive(sectionId);

    document
      .getElementById("bai-" + sectionId)
      ?.scrollIntoView({
        behavior: "smooth",
        block: "start",
      });
  };

  const renderCards = (items) => (
    <div className="bai-cards">
      {items
        .filter((item) => aiDocs[item])
        .map((item) => (
          <button
            type="button"
            key={item}
            onClick={() => go(item)}
          >
            <span aria-hidden="true">{"\u25c6"}</span>

            <strong>{aiDocs[item].title}</strong>

            <p>{aiDocs[item].description}</p>

            <span className="bai-card-arrow" aria-hidden="true">{"\u2192"}</span>
          </button>
        ))}
    </div>
  );

  const handleQuestion = (event) => {
    event.preventDefault();

    const query = question.trim().toLowerCase();

    if (!query) return;

    const match =
      ids.find((pageId) =>
        query.includes(
          aiDocs[pageId].title.toLowerCase()
        )
      ) ||
      ids.find((pageId) =>
        aiDocs[pageId].sections.some((section) =>
          section.title.toLowerCase().includes(query)
        )
      );

    if (match) {
      setAnswer(
        `Related documentation: ${aiDocs[match].title}. ${aiDocs[match].description}`
      );
    } else {
      setAnswer(
        "No matching topic found. Try searching the documentation using a specific keyword."
      );
    }
  };

  if (!doc) {
    return (
      <div className="bai">
        <p>Documentation could not be loaded.</p>
      </div>
    );
  }

  return (
    <div className={`bai ${dark ? "bai-dark" : ""}`}>
<DeveloperHeader
        activePage="build-with-ai"
        searchValue={search}
        searchResults={searchResults.map((pageId) => ({id: pageId, title: aiDocs[pageId].title, description: aiDocs[pageId].description}))}
        searchRef={searchRef}
        onSearchChange={setSearch}
        onSearchSelect={go}
        onAssistant={() => document.querySelector(".bai-ask input")?.focus()}
      />
      {/* Main documentation layout */}

      <div className="bai-layout">
        <aside className="bai-sidebar">
          <div className="bai-nav">
            {groups.map((group) => (
              <div key={group.title}>
                <button
                  type="button"
                  className="bai-group"
                  aria-expanded={group.title !== "Best Practices" || best}
                  onClick={() => group.title === "Best Practices" && setBest(!best)}
                >
                  {group.title === "Best Practices" ? (best ? "\u2304 " : "\u203a ") : ""}
                  {group.title}
                </button>
                {(group.title !== "Best Practices" || best) &&
                  group.ids.map((pageId) => (
                    <button
                      type="button"
                      key={pageId}
                      className={id === pageId ? "bai-selected" : ""}
                      aria-current={id === pageId ? "page" : undefined}
                      onClick={() => go(pageId)}
                    >
                      {aiDocs[pageId]?.title}
                    </button>
                  ))}
              </div>
            ))}
          </div><div className="bai-sidefooter">
            <span>English</span>

            <button
              type="button"
              aria-label="Toggle dark mode"
              onClick={() => setDark(!dark)}
            >
              {dark ? "Light mode" : "Dark mode"}
            </button>
          </div>
        </aside>

        {/* Main article */}

        <article className="bai-article">
          <span className="bai-category">
            {currentGroup?.title}
          </span>

          <h1>{doc.title}</h1>

          <p className="bai-lead">
            {doc.description}
          </p>

          {sections.map((section) => (
            <section
              key={section.title}
              id={"bai-" + slug(section.title)}
            >
              <h2>{section.title}</h2>

              {section.text &&
                section.text
                  .split(/\n\s*\n/)
                  .map((paragraph, index) => (
                    <p key={index}>{paragraph}</p>
                  ))}

              {/* AI tools diagram */}

              {section.diagram && (
                <div className="bai-diagram">
                  <div>
                    What are you trying to do?
                  </div>

                  <span aria-hidden="true">{"\u2193"}</span>

                  {renderCards([
                    "breeze-assistant",
                    "developer-mcp-server",
                    "agent-cli",
                    "remote-mcp-server",
                  ])}
                </div>
              )}

              {/* Agent architecture diagram */}

              {section.agentDiagram && (
                <div className="bai-diagram">
                  <div>User prompt</div>

                  <span aria-hidden="true">{"\u2193"}</span>

                  <div>LLM {"\u2194"} Tools</div>

                  <span aria-hidden="true">{"\u2193"}</span>

                  <div>
                    Instructions {"\u00b7"} Memory {"\u00b7"} Response
                  </div>
                </div>
              )}

              {/* Information cards */}

              {section.boxes?.map(
                ([title, description]) => (
                  <div
                    className="bai-note"
                    key={title}
                  >
                    <strong>{title}</strong>
                    <p>{description}</p>
                  </div>
                )
              )}

              {/* Step-by-step instructions */}

              {section.steps && (
                <ol>
                  {section.steps.map((step, index) => (
                    <li key={index}>{step}</li>
                  ))}
                </ol>
              )}

              {/* Documentation tables */}

              {section.table?.length > 0 && (
                <div className="bai-table">
                  <table>
                    <thead>
                      <tr>
                        {section.table[0].map(
                          (heading, index) => (
                            <th key={index}>
                              {heading}
                            </th>
                          )
                        )}
                      </tr>
                    </thead>

                    <tbody>
                      {section.table
                        .slice(1)
                        .map((row, rowIndex) => (
                          <tr key={rowIndex}>
                            {row.map(
                              (cell, cellIndex) => (
                                <td key={cellIndex}>
                                  {cell}
                                </td>
                              )
                            )}
                          </tr>
                        ))}
                    </tbody>
                  </table>
                </div>
              )}

              {/* Code examples */}

              {section.code && (
                <Code value={section.code} />
              )}

              {/* Internal documentation links */}

              {section.link &&
                aiDocs[section.link] && (
                  <button
                    type="button"
                    className="bai-textlink"
                    onClick={() => go(section.link)}
                  >
                    Learn more about{" "}
                    {aiDocs[section.link].title} {"\u2192"}
                  </button>
                )}

              {/* Related documentation cards */}

              {section.cards &&
                renderCards(section.cards)}
            </section>
          ))}

          <div className="bai-note">
            <strong>Developer information</strong>

            <p>
              Verify platform tools, permissions and
              endpoints before implementing an
              integration in a production environment.
            </p>
          </div>

          {doc.lastModified && (
            <p className="bai-modified">
              Last modified on {doc.lastModified}
            </p>
          )}

          {/* Page feedback */}

          <div className="bai-feedback">
            <span>
              {vote
                ? "Thanks for your feedback."
                : "Was this page helpful?"}
            </span>

            <div>
              <button
                type="button"
                className={
                  vote === "yes"
                    ? "bai-selected"
                    : ""
                }
                onClick={() => setVote("yes")}
              >
                Yes
              </button>

              <button
                type="button"
                className={
                  vote === "no"
                    ? "bai-selected"
                    : ""
                }
                onClick={() => setVote("no")}
              >
                No
              </button>
            </div>
          </div>

          {/* Previous and next navigation */}

          <div className="bai-next">
            {currentIndex > 0 && (
              <button
                type="button"
                onClick={() =>
                  go(ids[currentIndex - 1])
                }
              >
                <small>Previous</small>

                <br />

                {
                  aiDocs[ids[currentIndex - 1]]
                    .title
                }
              </button>
            )}

            {currentIndex < ids.length - 1 && (
              <button
                type="button"
                onClick={() =>
                  go(ids[currentIndex + 1])
                }
              >
                <small>Next</small>

                <br />

                {
                  aiDocs[ids[currentIndex + 1]]
                    .title
                }
              </button>
            )}
          </div>

          {/* Documentation question search */}

          <form
            className="bai-ask"
            onSubmit={handleQuestion}
          >
            <input
              type="text"
              placeholder="Ask a question"
              aria-label="Ask a question"
              value={question}
              onChange={(event) =>
                setQuestion(event.target.value)
              }
            />

            <button
              type="submit"
              aria-label="Submit question"
              disabled={!question.trim()}
            >
              {"\u2191"}
            </button>

            {answer && (
              <p role="status">{answer}</p>
            )}
          </form>
        </article>

        {/* Right-side table of contents */}

        <aside className="bai-toc">
          <strong>On this page</strong>

          {sections.map((section) => (
            <a
              key={section.title}
              href={
                "#bai-" + slug(section.title)
              }
              className={
                active === slug(section.title)
                  ? "bai-selected"
                  : ""
              }
              onClick={(event) =>
                scrollToSection(
                  event,
                  section.title
                )
              }
            >
              {section.title}
            </a>
          ))}
        </aside>
      </div>

      {/* Developer footer */}

      <footer className="bai-footer">
        <strong>
          Alchemize Technologies Developers
        </strong>

        <p>
          Copyright {"\u00a9"} 2026 Alchemize Technologies
        </p>
      </footer>
    </div>
  );
}
