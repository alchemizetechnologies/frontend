import "./DeveloperHeader.css";

const navigation = [
  { id: "docs", label: "Home", href: "/developer?page=docs" },
  { id: "basics", label: "Get Started", href: "/developer?page=basics" },
  { id: "apps-management", label: "Apps", href: "/developer?page=apps-management" },
  { id: "cms-overview", label: "CMS", href: "/developer?page=cms-overview" },
  { id: "api", label: "APIs", href: "/developer/api-reference" },
  { id: "tooling-cli", label: "Developer Tooling", href: "/developer?page=tooling-cli" },
  { id: "build-with-ai", label: "Build with AI", href: "/developer/build-with-ai?doc=introduction" },
];

export default function DeveloperHeader({
  activePage = "",
  activeGroup = "",
  searchValue = "",
  searchResults = [],
  searchRef,
  onSearchChange,
  onSearchSelect,
  onAssistant,
  onNavigate,
}) {
  const exactNavItem = navigation.find((item) => item.id === activePage);
  const isActive = (item) => {
    if (exactNavItem) return exactNavItem.id === item.id;
    if (activePage === "changelog") return false;

    return (
      (item.id === "basics" && activeGroup === "Get Started") ||
      (item.id === "apps-management" && activeGroup === "Apps") ||
      (item.id === "cms-overview" && activeGroup === "CMS") ||
      (item.id === "tooling-cli" && activeGroup === "Tooling")
    );
  };

  const navigate = (id, href) => {
    if (onNavigate) onNavigate(id, href);
    else window.location.assign(href);
  };

  return (
    <header className="developer-header">
      <div className="developer-header-top">
        <button
          type="button"
          className="developer-brand"
          onClick={() => navigate("docs", "/developer?page=docs")}
          aria-label="Alchemize Developers home"
        >
          <strong>Alchemize</strong><span>Developers</span>
        </button>

        <div className="developer-search-wrap">
          <input
            id="dp-search"
            ref={searchRef}
            type="search"
            value={searchValue}
            placeholder="Search documentation..."
            aria-label="Search developer documentation"
            onChange={(event) => onSearchChange?.(event.target.value)}
          />
          {searchValue.trim() && (
            <div className="developer-search-results" role="listbox">
              {searchResults.length ? searchResults.map((result) => (
                <button
                  type="button"
                  key={result.id}
                  role="option"
                  onClick={() => onSearchSelect?.(result.id)}
                >
                  <strong>{result.title}</strong>
                  {result.description && <small>{result.description}</small>}
                </button>
              )) : <p>No matching documentation found.</p>}
            </div>
          )}
        </div>

        <button type="button" className="developer-assistant-link" onClick={onAssistant}>
          <span aria-hidden="true">{"\u2727"}</span> Ask Assistant
        </button>
        <span className="developer-header-spacer" />
        <a className="developer-utility-link" href="/developer?page=docs">Changelog</a>
        <button type="button" className="developer-utility-link" onClick={() => navigate("login", "/login")}>Log In</button>
        <button type="button" className="developer-signup" onClick={() => navigate("signup", "/signup")}>Sign up <span aria-hidden="true">{"\u203a"}</span></button>
      </div>

      <nav className="developer-main-nav" aria-label="Developer portal">
        {navigation.map((item) => (
          <button
            type="button"
            key={item.id}
            className={isActive(item) ? "active" : ""}
            onClick={() => navigate(item.id, item.href)}
          >
            {item.label}
          </button>
        ))}
      </nav>
    </header>
  );
}
