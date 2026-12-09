import { useState } from "react";
import "./PerspectingAgent.css";

export default function ProspectingAgent() {
  const [domain, setDomain] = useState("");
  const [searchResult, setSearchResult] = useState(null);
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  async function findProspects(event) {
    event.preventDefault();
    setLoading(true);
    setError("");
    setSearchResult(null);

    try {
      const response = await fetch("/api/prospecting/search", {
        method: "POST",
        credentials: "same-origin",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ domain }),
      });
      const result = await response.json().catch(() => null);
      if (!response.ok) {
        throw new Error(
          typeof result?.detail === "string"
            ? result.detail
            : `Prospect search failed (${response.status}).`,
        );
      }
      if (!result || !Array.isArray(result.prospects)) {
        throw new Error("The prospecting service returned an invalid response.");
      }
      setSearchResult(result);
    } catch (searchError) {
      setError(
        searchError instanceof Error
          ? searchError.message
          : "Could not search alchemizetechnologies. Try again.",
      );
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="pa-page">
      <main className="pa-workspace">
        <header className="pa-workspace-header">
          <span className="pa-workspace-kicker">SALES / PROSPECTING</span>
          <h1>Prospecting Agent</h1>
          <p>Find real contacts associated with a company in your alchemizetechnologies CRM.</p>
        </header>

        <section className="pa-search-card" aria-labelledby="pa-search-title">
          <h2 id="pa-search-title">Search alchemizetechnologies for prospects</h2>
          <p>Enter a company website or domain to find its associated contacts.</p>
          <form className="pa-search-form" onSubmit={findProspects}>
            <label className="pa-search-field">
              <span>Company website or domain</span>
              <input
                type="text"
                name="domain"
                autoComplete="url"
                placeholder="example.com"
                value={domain}
                onChange={(event) => setDomain(event.target.value)}
                required
                maxLength={253}
              />
            </label>
            <button type="submit" className="pa-search-submit" disabled={loading}>
              {loading ? "Searching..." : "Find prospects"}
            </button>
          </form>
          <p className="pa-search-note">
            Results come directly from your connected alchemizetechnologies company and contact records.
          </p>
        </section>

        {error && <p className="pa-search-error" role="alert">{error}</p>}

        {loading && (
          <p className="pa-search-status" role="status" aria-live="polite">
            Searching alchemizetechnologies...
          </p>
        )}

        {searchResult && (
          <section className="pa-results" aria-live="polite">
            {!searchResult.company ? (
              <div className="pa-empty-state">
                <h2>No matching company found</h2>
                <p>alchemizetechnologies has no company record for {searchResult.domain}.</p>
              </div>
            ) : (
              <>
                <header className="pa-results-header">
                  <div>
                    <span className="pa-results-kicker">alchemizetechnologies COMPANY</span>
                    <h2>{searchResult.company.name}</h2>
                    <p>{searchResult.company.domain}</p>
                  </div>
                  <span className="pa-results-count">
                    {searchResult.prospects.length} contacts
                  </span>
                </header>

                {searchResult.prospects.length === 0 ? (
                  <div className="pa-empty-state">
                    <h3>No associated contacts found</h3>
                    <p>This company record has no contacts in alchemizetechnologies.</p>
                  </div>
                ) : (
                  <div className="pa-prospect-list">
                    {searchResult.prospects.map((prospect) => (
                      <article className="pa-prospect-card" key={prospect.id}>
                        <div className="pa-prospect-heading">
                          <div>
                            <h3>{prospect.name || prospect.email || "Unnamed contact"}</h3>
                            {prospect.jobTitle && <p>{prospect.jobTitle}</p>}
                          </div>
                          {prospect.lifecycleStage && (
                            <span className="pa-prospect-stage">{prospect.lifecycleStage}</span>
                          )}
                        </div>
                        <dl className="pa-prospect-details">
                          <div>
                            <dt>Email</dt>
                            <dd>{prospect.email || "Not provided"}</dd>
                          </div>
                          <div>
                            <dt>Phone</dt>
                            <dd>{prospect.phone || "Not provided"}</dd>
                          </div>
                          {prospect.leadStatus && (
                            <div>
                              <dt>Lead status</dt>
                              <dd>{prospect.leadStatus}</dd>
                            </div>
                          )}
                        </dl>
                      </article>
                    ))}
                  </div>
                )}
              </>
            )}
          </section>
        )}
      </main>
    </div>
  );
}
