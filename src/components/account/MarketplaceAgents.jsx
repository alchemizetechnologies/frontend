import { useRef, useState } from "react";
import { FiArrowLeft, FiArrowRight, FiX } from "react-icons/fi";
import { HiSparkles } from "react-icons/hi2";
import { AppCard, AppRow } from "./MarketplaceApps";
import "./MarketplaceAgents.css";

const agents = [
  ["AA", "Audit Analyzer", "Uncover usage trends with audit log insights."],
  ["CH", "Customer Health Agent", "Assesses customer health and suggests next best actions."],
  ["DT", "Developer Tool Testing Agent", "Helps developers test their custom agent tools."],
  ["SP", "Shopify Store Performance Agent", "Offers metrics, trends, and recommended actions for Shopify merchants."],
  ["CH", "Customer Handoff Agent", "Transfers accounts between owners using CRM & interaction data."],
  ["CR", "Company Research Agent", "Researches companies for great background info before reaching out."],
  ["DL", "Deal Loss Agent", "Identifies lost deal trends and recommends ways to improve win rates."],
  ["CR", "Call Recap Agent", "Transforms call transcripts into notes and follow up emails."],
  ["PA", "Prospecting Agent", "Research companies and prepare relevant prospecting context."],
  ["CS", "Customer Support Agent", "Help your team find answers from approved knowledge sources."],
  ["DA", "Data Agent", "Explore workspace data and summarize useful trends."],
].map(([initials, title, description], index) => ({
  initials, title, description,
  subtitle: index < 8 ? "By alchemizretechnologies | <10 installs" : "By Alchemize",
  kind: index === 0 ? "Assistant" : index < 8 ? "Agent Template" : "Agent",
}));

const attention = { heading: "Getting attention today", items: agents.slice(0, 7) };
const rising = { heading: "Activity on the rise", items: [1, 4, 2, 3, 5, 6, 7].map(i => agents[i]) };
const apps = ["Zoom", "Shopify", "Jira", "LinePilot: Automate line items", "Clone Attack"];

export default function MarketplaceAgents({ query, onBreeze }) {
  const [view, setView] = useState("featured");
  const [selected, setSelected] = useState(null);
  const dialog = useRef(null);
  const root = useRef(null);
  const matches = agents.filter(item => Object.values(item).join(" ").toLowerCase().includes(query));

  function navigate(next) {
    setView(next);
    root.current.parentElement.scrollTop = 0;
  }

  function select(item) {
    setSelected(item);
    dialog.current.showModal();
  }

  return (
    <div className="ma-page ma-agents" ref={root}>
      {query || view === "all" ? <>
        {!query && <button className="ma-pill" onClick={() => navigate("featured")}><FiArrowLeft /> Back to featured agents</button>}
        <h2>{query ? "Search results" : "Explore all Agents"} ({matches.length})</h2>
        {!matches.length && <p>No agents match your search. Try another name or task.</p>}
        <div className="ma-grid">{matches.map(item => <AppCard key={item.title} item={item} select={select} />)}</div>
      </> : <>
        {view === "featured" ? <>
          <section className="ma-banner">
            <div>
              <h2>Meet Breeze Assistant</h2>
              <p>Remembers your preferences, knows your business, works where you do. Chat, create, and stay productive anywhere.</p>
              <button className="ma-pill" onClick={onBreeze}>Explore more <FiArrowRight /></button>
            </div>
            <div className="ma-breeze" aria-hidden="true">
              <div><HiSparkles /> Breeze Assistant</div>
              <span>Summarize my latest call</span>
              <div><HiSparkles /> Call recap ready</div>
            </div>
          </section>
          <AppRow group={attention} select={select} />
        </> : <button className="ma-pill" onClick={() => navigate("featured")}><FiArrowLeft /> Back to featured agents</button>}
        <section className="ma-collection">
          <div className="ma-collection-head">
            <h2>{view === "collections" ? "All collections" : "Explore collections to help you get started"}</h2>
            {view === "featured" && <button onClick={() => navigate("collections")}>View all collections <FiArrowRight /></button>}
          </div>
          <div className="ma-actions">
            <div>
              <h3>Apps with Actions</h3>
              <p>Your favorite apps now include actions. Add them to Agent Builder in Agent Hub to customize your agents.</p>
              <button className="ma-pill" onClick={() => select({title: "Apps with Actions", collection: true})}>View collection</button>
            </div>
            <ul>{apps.map(name => <li key={name}>{name}</li>)}<li>+1 more</li></ul>
          </div>
        </section>
        {view === "featured" && <>
          <AppRow group={rising} select={select} />
          <section className="ma-end">
            <h2>Explore all Agents</h2>
            <p>Find digital teammates to help qualify prospects, book meetings, update CRM data, and more.</p>
            <button className="ma-pill" onClick={() => navigate("all")}>Explore all</button>
          </section>
        </>}
      </>}
      <dialog className="ma-dialog" ref={dialog} aria-labelledby="agent-detail">
        <button aria-label="Close" onClick={() => dialog.current.close()}><FiX /></button>
        <h2 id="agent-detail">{selected?.title}</h2>
        {selected?.collection ? <>
          <p>Featured integrations for Agent Builder</p>
          <ul>{apps.map(name => <li key={name}>{name}</li>)}</ul>
        </> : <>
          <small>{selected?.kind} &middot; {selected?.subtitle}</small>
          <p>{selected?.description}</p>
        </>}
      </dialog>
    </div>
  );
}
