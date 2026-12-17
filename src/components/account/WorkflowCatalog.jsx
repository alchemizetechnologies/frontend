import { useRef, useState } from "react";
import { FiArrowLeft, FiArrowRight, FiGitBranch, FiMail, FiUser, FiX } from "react-icons/fi";
import { HiSparkles } from "react-icons/hi2";
import { AppRow } from "./MarketplaceApps";
import groups from "./workflowGroups.json";
import "./WorkflowCatalog.css";

const templates = [...new Map(groups.flatMap(group =>
  group.items.map(item => [item.title, item])
)).values()];
const categories = [...new Set(templates.map(item => item.category).filter(Boolean))].sort();

function WorkflowCard({ item, select }) {
  const ai = /\bAI\b|research brief/i.test(item.description);
  return (
    <button type="button" className="ma-card" onClick={() => select(item)}>
      <span className="wf-symbols">
        {ai && <HiSparkles aria-label="AI" />}
        {item.category === "Manage Payments" && <FiGitBranch aria-hidden="true" />}
        <FiUser aria-hidden="true" />
        {item.beta && <em>BETA</em>}
      </span>
      <strong>{item.title}</strong>
      <small>By alchemizretechnologies <span>Used {item.usage}</span></small>
      <span className="ma-description">{item.description}</span>
      <span className="wf-tags">
        <b>Workflow Template</b>
        {item.category && <b>{item.category}</b>}
      </span>
    </button>
  );
}

export default function WorkflowCatalog({ query }) {
  const [browse, setBrowse] = useState(false);
  const [category, setCategory] = useState("");
  const [selected, setSelected] = useState(null);
  const dialog = useRef(null);
  const root = useRef(null);
  function switchView(next) {
    setBrowse(next);
    setCategory("");
    root.current.parentElement.scrollTop = 0;
  }
  function select(item) {
    setSelected(item);
    dialog.current.showModal();
  }
  const matches = templates.filter(item =>
    (!category || item.category === category) &&
    [item.title, item.category, item.description, item.beta && "beta", "alchemizretechnologies Workflow Template"]
      .filter(Boolean).join(" ").toLowerCase().includes(query)
  );
  return (
    <div className="ma-page wf-catalog" ref={root}>
      {browse || query ? <>
        {!query && <button className="ma-pill" onClick={() => switchView(false)}><FiArrowLeft /> Featured workflows</button>}
        <div className="wf-filter">
          <h2>{query ? "Search results" : "All workflow templates"} ({matches.length})</h2>
          <select aria-label="Workflow category" value={category} onChange={event => setCategory(event.target.value)}>
            <option value="">All categories</option>
            {categories.map(name => <option key={name}>{name}</option>)}
          </select>
        </div>
        {!matches.length && <p>No matching workflows. Try another search or category.</p>}
        <div className="ma-grid">
          {matches.map(item => <WorkflowCard key={item.title} item={item} select={select} />)}
        </div>
      </> : <>
        <section className="ma-banner">
          <div>
            <h2>Automate easier with templates.</h2>
            <p>Browse workflow templates for the processes you run every day. Apply one and make it yours.</p>
            <button className="ma-pill" onClick={() => switchView(true)}>Explore more <FiArrowRight /></button>
          </div>
          <div className="wf-preview" aria-hidden="true">
            <span><FiUser /> New contact created</span>
            <span><FiMail /> Send welcome email</span>
          </div>
        </section>
        {groups.map(group => <AppRow key={group.heading} group={group} Card={WorkflowCard} select={select} />)}
        <section className="ma-end">
          <h2>Explore all Workflow Templates</h2>
          <p>Can’t find what you’re looking for? Browse all products and refine your search.</p>
          <button className="ma-pill" onClick={() => switchView(true)}>See all workflows</button>
        </section>
      </>}
      <dialog ref={dialog} className="ma-dialog" aria-labelledby="wf-detail">
        <button aria-label="Close" onClick={() => dialog.current.close()}><FiX /></button>
        <h2 id="wf-detail">{selected?.title}</h2>
        <small>By alchemizretechnologies &middot; Used {selected?.usage}</small>
        <p>{selected?.description}</p>
        <strong>{selected?.category || "Workflow Template"}</strong>
      </dialog>
    </div>
  );
}
