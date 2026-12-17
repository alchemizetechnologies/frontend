import { useEffect, useMemo, useRef, useState } from "react";
import "./AccountContact.css";

const INITIAL_CONTACTS = [
  {
    id: "c-1",
    name: "Brian Halligan (Sa...",
    fullName: "Brian Halligan",
    email: "bh@alchemizetechnologies.com",
    phone: "--",
    owner: "No owner",
    company: "alchemizetechnologies",
    lastActivity: "Yesterday at 12:22 PM GMT+...",
    leadStatus: "--",
    createDate: "Yesterday at 12:22 PM GMT+...",
    assignedToMe: false,
  },
  {
    id: "c-2",
    name: "Maria Johnson (Sa...",
    fullName: "Maria Johnson",
    email: "emailmaria@alchemizetechnologies.co...",
    phone: "--",
    owner: "No owner",
    company: "alchemizetechnologies",
    lastActivity: "Yesterday at 2:22 PM GMT+5:...",
    leadStatus: "--",
    createDate: "Yesterday at 12:22 PM GMT+...",
    assignedToMe: true,
  },
];

export default function AccountContact({initialCreate = false}) {
  const [activeTab, setActiveTab] = useState("all"); // all | mine | unassigned
  const [contacts, setContacts] = useState(() => {
    try { const saved = JSON.parse(localStorage.getItem("workspace.contacts.v1")); return Array.isArray(saved) ? saved : INITIAL_CONTACTS; }
    catch { return INITIAL_CONTACTS; }
  });
  const [selectedIds, setSelectedIds] = useState([]);
  const [tableSearch, setTableSearch] = useState("");
  const [emailBannerDismissed, setEmailBannerDismissed] = useState(false);
  const [gmailConnected, setGmailConnected] = useState(false);
  const [addModalOpen, setAddModalOpen] = useState(initialCreate);
  const [newName, setNewName] = useState("");
  const [newEmail, setNewEmail] = useState("");
  const [newCompany, setNewCompany] = useState("alchemizetechnologies");
  const [toastMsg, setToastMsg] = useState("");

  useEffect(() => {
    try { localStorage.setItem("workspace.contacts.v1", JSON.stringify(contacts)); } catch { /* storage unavailable */ }
  }, [contacts]);

  const tableSearchRef = useRef(null);

  useEffect(() => {
    const onKey = (e) => {
      if (e.key === "/" && document.activeElement.tagName !== "INPUT") {
        e.preventDefault();
        tableSearchRef.current?.focus();
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  const showToast = (msg) => {
    setToastMsg(msg);
    setTimeout(() => setToastMsg(""), 2400);
  };

  const filteredContacts = useMemo(() => {
    return contacts.filter((item) => {
      if (activeTab === "mine" && !item.assignedToMe) return false;
      if (activeTab === "unassigned" && item.owner !== "No owner") return false;
      const q = tableSearch.trim().toLowerCase();
      if (!q) return true;
      return (
        item.fullName.toLowerCase().includes(q) ||
        item.email.toLowerCase().includes(q) ||
        item.company.toLowerCase().includes(q)
      );
    });
  }, [contacts, activeTab, tableSearch]);

  const toggleSelectAll = () => {
    if (filteredContacts.every((c) => selectedIds.includes(c.id))) {
      setSelectedIds((prev) => prev.filter((id) => !filteredContacts.some((c) => c.id === id)));
    } else {
      setSelectedIds((prev) => [...new Set([...prev, ...filteredContacts.map((c) => c.id)])]);
    }
  };

  const toggleSelectRow = (id) => {
    setSelectedIds((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
  };

  const handleAddContact = (e) => {
    e.preventDefault();
    if (!newName.trim() || !newEmail.trim()) return;
    const created = {
      id: `c-${Date.now()}`,
      name: newName.trim().length > 20 ? `${newName.trim().slice(0, 19)}...` : newName.trim(),
      fullName: newName.trim(),
      email: newEmail.trim(),
      phone: "--",
      owner: "No owner",
      company: newCompany.trim() || "alchemizetechnologies",
      lastActivity: "Just now",
      leadStatus: "New",
      createDate: "Just now",
      assignedToMe: true,
    };
    setContacts((prev) => [created, ...prev]);
    setNewName("");
    setNewEmail("");
    setAddModalOpen(false);
    showToast(`Added ${created.fullName} to Contacts`);
  };

  const handleExport = () => {
    const csvRows = [
      ["Name", "Email", "Phone Number", "Contact owner", "Primary company", "Lead Status"],
      ...filteredContacts.map((c) => [
        c.fullName,
        c.email,
        c.phone,
        c.owner,
        c.company,
        c.leadStatus,
      ]),
    ];
    const blob = new Blob([csvRows.map((r) => r.join(",")).join("\n")], {
      type: "text/csv;charset=utf-8;",
    });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = "alchemizetechnologies-contacts.csv";
    a.click();
    URL.revokeObjectURL(url);
    showToast("Exported contacts CSV");
  };

  const handleClone = () => {
    const source =
      contacts.find((c) => selectedIds.includes(c.id)) || filteredContacts[0];
    if (!source) return;
    const cloned = {
      ...source,
      id: `c-clone-${Date.now()}`,
      fullName: `${source.fullName} (Copy)`,
      name: `${source.fullName.slice(0, 13)}...`,
    };
    setContacts((prev) => [cloned, ...prev]);
    showToast(`Cloned ${source.fullName}`);
  };

  return (
    <div className="account-contacts-root">
        <section className="hs-contacts-sheet">
          {/* Top Email Sync Banner */}
          {!emailBannerDismissed && (
            <section className="hs-email-banner">
              <div className="hs-email-banner-copy">
                <h2>Connect your email to sync all your contacts and conversations in one place</h2>
                <p>
                  alchemizetechnologies uses this connection to organize communication history and enrich profiles with accurate job titles, locations, and more.
                </p>
                <button
                  type="button"
                  className={`hs-gmail-btn ${gmailConnected ? "is-connected" : ""}`}
                  onClick={() => {
                    setGmailConnected((v) => !v);
                    showToast(!gmailConnected ? "Gmail demo enabled (no real connection)" : "Gmail demo disabled");
                  }}
                >
                  <span className="hs-gmail-m">M</span>
                  <span>{gmailConnected ? "Gmail demo enabled ✓" : "Connect Gmail"}</span>
                </button>
              </div>
              <button
                type="button"
                className="hs-banner-close"
                aria-label="Dismiss banner"
                onClick={() => setEmailBannerDismissed(true)}
              >
                ✕
              </button>
            </section>
          )}

          {/* Main Contacts Card Container */}
          <section className="hs-contacts-card">
            {/* Title + Actions Header */}
            <div className="hs-contacts-head">
              <div className="hs-contacts-title-wrap">
                <h1>Contacts</h1>
                <span className="hs-title-caret">⌄</span>
              </div>

              <div className="hs-contacts-head-actions">
                <button
                  type="button"
                  className="hs-circle-tool-btn"
                  title="More options"
                  onClick={() => showToast("Table actions ready")}
                >
                  ⋮
                </button>
                <button
                  type="button"
                  className="hs-circle-tool-btn"
                  title="Import / Integrations"
                  onClick={() => showToast("Import wizard opened")}
                >
                  ⑂
                </button>
                <button
                  type="button"
                  className="hs-primary-teal-btn"
                  onClick={() => setAddModalOpen(true)}
                >
                  <span>Add contacts</span>
                  <span>▾</span>
                </button>
              </div>
            </div>

            {/* View Tabs */}
            <div className="hs-view-tabs">
              <button
                type="button"
                className={`hs-view-tab ${activeTab === "all" ? "is-active" : ""}`}
                onClick={() => setActiveTab("all")}
              >
                <span>⊞</span>
                <span>All contacts</span>
              </button>
              <button
                type="button"
                className={`hs-view-tab ${activeTab === "mine" ? "is-active" : ""}`}
                onClick={() => setActiveTab("mine")}
              >
                <span>⊞</span>
                <span>My contacts</span>
              </button>
              <button
                type="button"
                className={`hs-view-tab ${activeTab === "unassigned" ? "is-active" : ""}`}
                onClick={() => setActiveTab("unassigned")}
              >
                <span>⊞</span>
                <span>Unassigned contacts</span>
              </button>
              <button
                type="button"
                className="hs-tab-plus"
                title="New saved view"
                onClick={() => showToast("Saved view created")}
              >
                +
              </button>
            </div>

            {/* Filter & Search Toolbar */}
            <div className="hs-filter-toolbar">
              <div className="hs-filter-left">
                <div className="hs-table-search">
                  <span>⌕</span>
                  <input
                    ref={tableSearchRef}
                    type="text"
                    placeholder="Search ( / )"
                    value={tableSearch}
                    onChange={(e) => setTableSearch(e.target.value)}
                  />
                </div>

                <button
                  type="button"
                  className="hs-chip-btn is-mint"
                  onClick={() => showToast("Quick filters active")}
                >
                  <span>≡</span>
                  <span>Filter</span>
                </button>

                <button
                  type="button"
                  className="hs-chip-btn"
                  onClick={() => {
                    setContacts((prev) => [...prev].reverse());
                    showToast("Sorted contacts");
                  }}
                >
                  <span>⇅</span>
                  <span>Sort by</span>
                </button>
              </div>

              <div className="hs-filter-right">
                <div className="hs-view-toggle-pair">
                  <button type="button" className="is-active" title="List view">◫</button>
                  <button type="button" title="Board view">▤</button>
                </div>
                <button type="button" className="hs-square-btn" title="Column settings">⚙</button>
                <button type="button" className="hs-square-btn" title="Collapse toolbar">⌃</button>
              </div>
            </div>

            {/* Quick Property Filter Strip */}
            <div className="hs-prop-strip">
              <button type="button" className="hs-prop-item">
                <span>Contact owner</span>
                <span>▾</span>
              </button>
              <button type="button" className="hs-prop-item">
                <span>Create date</span>
                <span>▾</span>
              </button>
              <button type="button" className="hs-prop-item">
                <span>Last activity date</span>
                <span>▾</span>
              </button>
              <button type="button" className="hs-prop-item">
                <span>Lead status</span>
                <span>▾</span>
              </button>

              <span className="hs-prop-divider" />

              <button type="button" className="hs-prop-icon-btn" title="Add filter">+</button>
              <button type="button" className="hs-prop-icon-btn" title="Edit properties">✎</button>

              <button type="button" className="hs-prop-item is-adv">
                <span>≡</span>
                <span>Advanced filters</span>
              </button>
            </div>

            {/* Horizontally Scrollable Data Grid */}
            <div className="hs-grid-wrap">
              <table className="hs-contacts-table">
                <thead>
                  <tr>
                    <th className="hs-col-check">
                      <input
                        type="checkbox"
                        checked={
                          filteredContacts.length > 0 &&
                          filteredContacts.every((c) => selectedIds.includes(c.id))
                        }
                        onChange={toggleSelectAll}
                      />
                    </th>
                    <th>Name</th>
                    <th>Email</th>
                    <th>Phone Number</th>
                    <th>Contact owner</th>
                    <th>Primary company</th>
                    <th>Last Activity Date</th>
                    <th>Lead Status</th>
                    <th>Create Date ↓</th>
                    <th className="hs-col-plus">+</th>
                  </tr>
                </thead>
                <tbody>
                  {filteredContacts.map((person) => {
                    const checked = selectedIds.includes(person.id);
                    return (
                      <tr
                        key={person.id}
                        className={checked ? "is-selected" : ""}
                      >
                        <td className="hs-col-check">
                          <input
                            type="checkbox"
                            checked={checked}
                            onChange={() => toggleSelectRow(person.id)}
                          />
                        </td>
                        <td className="hs-cell-name">
                          <span className="hs-row-chev">›</span>
                          <span className="hs-mini-hs">❂</span>
                          <span className="hs-link-text">{person.name}</span>
                        </td>
                        <td>
                          <span className="hs-link-text">
                            {person.email} <small>↗</small>
                          </span>
                        </td>
                        <td>{person.phone}</td>
                        <td>{person.owner}</td>
                        <td>
                          <span className="hs-company-cell">
                            <span className="hs-mini-hs">❂</span>
                            <span className="hs-link-text">{person.company}</span>
                          </span>
                        </td>
                        <td>{person.lastActivity}</td>
                        <td>{person.leadStatus}</td>
                        <td>{person.createDate}</td>
                        <td />
                      </tr>
                    );
                  })}
                  {filteredContacts.length === 0 && (
                    <tr>
                      <td colSpan={10} className="hs-empty-row">
                        No contacts match your current filter.
                      </td>
                    </tr>
                  )}
                </tbody>
              </table>
            </div>

            {/* Bottom Summary & Action Bar */}
            <div className="hs-bottom-bar">
              <div className="hs-count-pill">
                {filteredContacts.length}{" "}
                {filteredContacts.length === 1 ? "contact" : "contacts"}
              </div>

              <div className="hs-bottom-actions">
                <button
                  type="button"
                  className="hs-ghost-pill"
                  title="Refresh list"
                  onClick={() => showToast("Contacts refreshed")}
                >
                  ↻
                </button>
                <button
                  type="button"
                  className="hs-outline-pill"
                  onClick={handleExport}
                >
                  <span>⤓</span>
                  <span>Export</span>
                </button>
                <button
                  type="button"
                  className="hs-outline-pill"
                  onClick={handleClone}
                >
                  <span>❐</span>
                  <span>Clone</span>
                </button>
              </div>
            </div>
          </section>
        </section>

        {/* Add Contact Modal */}
        {addModalOpen && (
          <div className="hs-modal-backdrop" onClick={() => setAddModalOpen(false)}>
            <form
              className="hs-modal-card"
              onClick={(e) => e.stopPropagation()}
              onSubmit={handleAddContact}
            >
              <div className="hs-modal-head">
                <h3>Create contact</h3>
                <button type="button" onClick={() => setAddModalOpen(false)}>
                  ✕
                </button>
              </div>
              <label className="hs-field">
                <span>Full Name</span>
                <input
                  type="text"
                  required
                  placeholder="e.g. Aarav Sharma"
                  value={newName}
                  onChange={(e) => setNewName(e.target.value)}
                />
              </label>
              <label className="hs-field">
                <span>Email</span>
                <input
                  type="email"
                  required
                  placeholder="aarav@company.com"
                  value={newEmail}
                  onChange={(e) => setNewEmail(e.target.value)}
                />
              </label>
              <label className="hs-field">
                <span>Primary Company</span>
                <input
                  type="text"
                  value={newCompany}
                  onChange={(e) => setNewCompany(e.target.value)}
                />
              </label>
              <div className="hs-modal-foot">
                <button
                  type="button"
                  className="hs-outline-pill"
                  onClick={() => setAddModalOpen(false)}
                >
                  Cancel
                </button>
                <button type="submit" className="hs-primary-teal-btn">
                  Create contact
                </button>
              </div>
            </form>
          </div>
        )}

        {toastMsg && <div className="hs-toast">{toastMsg}</div>}
    </div>
  );
}
