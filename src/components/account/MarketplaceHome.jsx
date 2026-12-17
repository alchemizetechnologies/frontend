import SolutionsPartners from "./SolutionsPartners";
import WorkflowCatalog from "./WorkflowCatalog";
import MarketplaceAgents from "./MarketplaceAgents";
import MarketplaceApps, { AppRow, AppCard } from "./MarketplaceApps";
import { SiMeta } from 'react-icons/si';
import { FiArrowRight, FiLayers, FiCheck, FiX, FiSearch } from "react-icons/fi";
import { useEffect, useRef, useState } from "react";
import MarketplaceTemplates from "../developer/MarketplaceTemplates";
import "./MarketplaceHome.css";

const apps = [
  { title: "Zoom", subtitle: "By Alchemize Technologies · 89K installs", description: "Use Zoom with Alchemize Technologies meetings, workflows, contact records and more.", mark: "Z", tone: "blue" },
  { title: "Gmail", subtitle: "By Alchemize Technologies · 519K installs", description: "Bring Alchemize Technologies to your inbox with the Alchemize Technologies integration for Gmail.", mark: "M", tone: "coral" },
  { title: "Facebook Messenger", subtitle: "By Alchemize Technologies · 45K installs", description: "Manage all Messenger conversations and bots in Alchemize Technologies.", mark: "f", tone: "blue" },
  { title: "Facebook Lead Ads & Conversions API", subtitle: "By Meta · 2K installs", description: "Turn lifecycle stages into ad optimization and help Meta learn which ads bring revenue.", mark: "f", tone: "blue" },
  { title: "Calendly", subtitle: "By Calendly · 38K installs", description: "Sync contacts, activity, and meeting recaps to Alchemize Technologies.", mark: "C", tone: "violet" },
  { title: "Meta Ads", subtitle: "By Alchemize Technologies · 127K installs", description: "Create, manage, optimize, and report on Facebook and Instagram adsâ€”all from Alchemize Technologies.", mark: "M", tone: "blue" },
  { title: "SurveyMonkey", subtitle: "By Alchemize · 12K installs", description: "Take action on your survey data in your workspace.", mark: "S", tone: "green" },
  { title: "SharePoint & OneDrive", subtitle: "By Alchemize · 700+ installs", description: "Link files and folders to your CRM records.", mark: "S·â˜", tone: "blue" },
  { title: "Google Calendar", subtitle: "By Alchemize · 5K installs", description: "Keep meetings and contacts in sync.", mark: "31", tone: "yellow" },
  { title: "Google Drive", subtitle: "By Alchemize · 23K installs", description: "Link drives, folders, and files to workspace records.", mark: "â–³", tone: "yellow" },
];
const makeListing = (title, subtitle, description, mark, tone = "teal", kind = "App") => ({ title, subtitle, description, mark, tone, kind });
const recentActivity = [
  makeListing("SurveyMonkey", "By Alchemize Technologies · 12K installs", "Take action on your SurveyMonkey data in Alchemize Technologies.", "S", "green"),
  makeListing("Microsoft SharePoint & OneDrive", "By Alchemize Technologies · 700+ installs", "Link files and folders to CRM records and automate file management through workflows.", "S", "blue"),
  makeListing("Alchemize Technologies connector for Claude", "By Alchemize Technologies · 305K installs", "Get personalized insights from your workspace context and take action in Claude.", "✳", "coral", "Connector"),
  makeListing("Google Drive", "By Alchemize Technologies · 23K installs", "Link drives, folders, and files to CRM records and automate file management.", "△", "yellow"),
  makeListing("Google Meet", "By Alchemize Technologies · 77K installs", "Meeting links, recordings, and transcripts for Google Meet in Alchemize Technologies.", "M", "blue"),
  makeListing("Alchemize Technologies connector for ChatGPT", "By Alchemize Technologies · 172K installs", "Get AI-powered insights from your workspace context in ChatGPT.", "✳", "coral", "Connector"),
  makeListing("Shopify", "By Alchemize Technologies · 15K installs", "Sync Shopify and workspace data, with Data Hub support.", "S", "green"),
];
const popularCatalog = [
  apps[1], makeListing("Google Calendar", "By Alchemize Technologies · 343K installs", "Book meetings quickly and easily with Alchemize Technologies and Google Calendar.", "31", "blue"),
  recentActivity[2], makeListing("Outlook", "By Alchemize Technologies · 245K installs", "Bring Alchemize Technologies to your Outlook inbox.", "O", "blue"),
  makeListing("Alchemize Technologies for WordPress", "By Alchemize Technologies · 161K installs", "Connect lead capture and contact management with WordPress.", "W", "blue"),
  makeListing("Zapier", "By Alchemize Technologies · 165K installs", "Automate and connect Alchemize Technologies to thousands of apps.", "Z", "coral"), recentActivity[5],
];
const portalCatalog = [apps[0], apps[1], apps[2], apps[3], apps[4], apps[5], popularCatalog[5]];
const gettingAttention = [
  ["Emailable", "By Emailable · 1K installs", "Simple, reliable, and affordable email verification solutions."],
  ["Lumo (formerly LITTLE HELP CONNECT)", "By Little Help Agency LLC · 800+ installs", "Send LINE from Alchemize Technologies segments and workflows. Plan and analyze with an AI agent."],
  ["Workflow Clone, Merge & Delete", "By Integration Glue · 600+ installs", "Clone records and associated records."],
  ["WhatsApp for Sales", "By Rasayel, Inc. · 100+ installs", "Integrate WhatsApp and Alchemize Technologies for better visibility and collaboration."],
  ["WhatHub: WhatsApp Integration", "By Leadsruptive · 2K installs", "Save WhatsApp conversations and access Alchemize Technologies contact info from WhatsApp."],
  ["Workflow Data Format Actions", "By Integration Glue · 500+ installs", "Clean and standardize text, date, number, and phone number data."],
  ["Workflow Date Calculator", "By Exelab · 1K installs", "Calculate a date property in your workflows."],
].map(([title, subtitle, description], i) => ({ title, subtitle, description, mark: title[0], tone: ["teal", "violet", "blue", "green"][i % 4] }));
const newArrivals = [
  ["UK Company Verification", "By Plugivo · <10 installs", "Find and verify UK companies with official Companies House data, on Company records and in workflows.", "App"],
  ["Ecomail.app", "By Ecomail.cz, s.r.o. · <10 installs", "Email and SMS marketing powered by your Alchemize Technologies contacts.", "App"],
  ["Kylon", "By Pure Reason Inc. · <10 installs", "AI agents that work in your Alchemize Technologies CRM alongside your team.", "Connector"],
  ["Bond", "By Bond App Inc. · 20+ installs", "The AI to-do list that updates itself with customer context in your meeting briefs.", "App"],
  ["Monkedo", "By Z Software · <10 installs", "No-code automation that connects Alchemize Technologies with 400+ apps.", "App"],
  ["Front MCP", "By Front · 20+ installs", "Look up Alchemize Technologies CRM records directly from a Front conversation.", "Connector"],
  ["Enterpret", "By Enterpret · 30+ installs", "Bring Alchemize Technologies tickets, conversations, emails, calls and surveys into Enterpret.", "App"],
].map(([title, subtitle, description, kind], i) => ({ title, subtitle, description, kind, mark: title[0], tone: ["blue", "coral", "violet", "green"][i % 4] }));
const marketingAutomation = [
  ["Make", "By Make · 54K installs", "Connect Alchemize Technologies to any app or API to automate your workflows."],
  ["Mailchimp Campaign Sync", "By Alchemize Technologies · 31K installs", "Sync email activity and contacts between Alchemize Technologies and Mailchimp."],
  ["Sakari SMS Texting", "By Sakari SMS · 6K installs", "The original SMS texting integration for Alchemize Technologies with two-way and automated messaging."],
  ["Kickbox Email Validation", "By Kickbox, Inc. · 3K installs", "Validate email addresses to ensure inbox placement and improve ROI."],
  ["WooCommerce by MakeWebBetter", "By MakeWebBetter · 9K installs", "Integrate WooCommerce with Alchemize Technologies CRM, abandoned cart and automation."],
  ["Sinch Engage SMS", "By Sinch · 2K installs", "Send SMS, MMS, WhatsApp, and RCS in Alchemize Technologies from workflows or Breeze agents."],
  ["G2", "By G2 · 3K installs", "Create a review campaign and send review invites using a pre-built email template."],
].map(([title, subtitle, description], i) => ({ title, subtitle, description, mark: title[0], tone: ["violet", "coral", "green", "blue"][i % 4] }));
const suggestions = [
  ["Outlook Calendar", "By Alchemize Technologies · 147K installs", "Book meetings quickly and easily with Alchemize Technologies and Outlook Calendar.", "App"],
  ["Alchemize Technologies connector for ChatGPT", "By Alchemize Technologies · 172K installs", "Get AI-powered insights from your Alchemize Technologies context and take action, right in ChatGPT.", "Connector"],
  ["Outlook", "By Alchemize Technologies · 245K installs", "Bring Alchemize Technologies to your inbox with the Alchemize Technologies integration for Outlook.", "App"],
  ["Google Calendar", "By Alchemize Technologies · 343K installs", "Book meetings quickly and easily with Alchemize Technologies and Google Calendar.", "App"],
  ["Stripe Payment Processing", "By Alchemize Technologies · 25K installs", "Get paid faster and increase revenue with Stripe + Revenue Hub.", "App"],
  ["Google Data Connector", "By Google Inc. · 25K installs", "Seamlessly bring your Alchemize Technologies data to Google Ads in just a few clicks.", "App"],
  ["Slack", "By Alchemize Technologies · 79K installs", "Manage CRM records, get AI-powered assistance from Breeze, and collaborate with your team.", "App"],
].map(([title, subtitle, description, kind], i) => ({ title, subtitle, description, kind, mark: title[0], tone: ["blue", "coral", "blue", "green"][i % 4] }));
const allMarketplaceApps = [...apps, ...recentActivity, ...popularCatalog, ...gettingAttention, ...newArrivals, ...marketingAutomation, ...suggestions]
  .filter((item, index, items) => items.findIndex((candidate) => candidate.title === item.title) === index);
const collections = [
  { title: "Alchemize Technologies Connectors", description: "Your Alchemize Technologies customer context, now inside Claude, ChatGPT, Gemini, and Copilot.", items: ["Alchemize Technologies connector for Claude", "Alchemize Technologies connector for ChatGPT", "Alchemize Technologies Agent for Copilot", "Alchemize Technologies connector for Gemini"] },
  { title: "Partner Connectors", description: "Your team's tools, connected to Alchemize Technologies so your agents can act on everything.", items: ["Asana Connector", "Amplitude Connector", "Notion Connector", "+11 more"] },
  { title: "Recently Updated Apps", description: "Browse fresh app updates and discover what's new in the Alchemize Technologies Marketplace.", items: ["Calendly", "Microsoft SharePoint & OneDrive", "Alchemize Technologies connector for Gemini", "TikTok Ads", "Snapchat Ads", "+17 more"] },
];



export default function MarketplaceHome({ onPreferences, onNavigate, onBreeze, initialTab = "Solutions Partners" }) {
  const [tab, setTab] = useState(initialTab);
  const [query, setQuery] = useState("");
  const [openMenu, setOpenMenu] = useState("");
  const [preview, setPreview] = useState(null);
  const menuRef = useRef(null);
  const dialog = useRef(null);
  function select(item) {
    setPreview(item);
    dialog.current.showModal();
  }
  const menus = {
    Manage: [
      ["Connected Apps", () => onPreferences("Connected Apps")],
      ["Templates", () => onPreferences("Marketplace Downloads")],
      ["Added Agents", () => onNavigate("customer agent")],
    ],
    Build: [["Apps", () => onNavigate("developer projects")]],
  };
  useEffect(() => {
    if (!openMenu) return;
    function dismiss(event) {
      if (!menuRef.current?.contains(event.target)) setOpenMenu("");
    }
    function escape(event) {
      if (event.key !== "Escape") return;
      menuRef.current?.querySelector('[aria-expanded="true"]')?.focus();
      setOpenMenu("");
    }
    document.addEventListener("pointerdown", dismiss);
    document.addEventListener("focusin", dismiss);
    document.addEventListener("keydown", escape);
    return () => {
      document.removeEventListener("pointerdown", dismiss);
      document.removeEventListener("focusin", dismiss);
      document.removeEventListener("keydown", escape);
    };
  }, [openMenu]);
  const normalizedQuery = query.trim().toLowerCase();
  const filterItems = (items) => items.filter((item) => `${item.title} ${item.subtitle} ${item.description}`.toLowerCase().includes(normalizedQuery));
  const renderCatalogSection = (title, items, description) => (
    <AppRow key={title} group={{heading:title, items}} select={select}
      header={<div className="mh-section-heading">
        <div><h2>{title}</h2><p>{description}</p></div>
        <button onClick={() => setTab("Apps")}>Explore all <FiArrowRight /></button>
      </div>}
    />
  );

  return (
    <div className={tab === "Home" ? "mh-marketplace mh-apps mh-home" : ["Apps", "Agents", "Workflows", "Solutions Partners"].includes(tab) ? "mh-marketplace mh-apps" : "mh-marketplace"}>
      <header className="mh-header">
        <h1>Marketplace</h1>
        <label className="mh-search"><span className="mh-sr-only">Search marketplace</span><input value={query} onChange={(event) => setQuery(event.target.value)} placeholder="Search" /><FiSearch aria-hidden="true" /></label>
      </header>
      <nav className="mh-tabs" aria-label="Marketplace sections">
        <div className="mh-primary-tabs">{["Home", "Apps", "Agents", "Workflows", "Templates", "Solutions Partners"].map((item) => <button key={item} type="button" className={tab === item ? "active" : ""} onClick={() => { setTab(item); setOpenMenu("");  setQuery(""); }}>{item}</button>)}

        </div>
        <div className="mh-secondary-tabs" ref={menuRef}>
          {Object.entries(menus).map(([name, actions]) => (
            <div className="mh-menu-wrap" data-menu={name} key={name}>
              <button type="button" aria-expanded={openMenu === name}
                onClick={() => setOpenMenu(openMenu === name ? "" : name)}>
                {name}<span className="mh-chevron" aria-hidden="true" />
              </button>
              {openMenu === name && (
                <div className="mh-menu mh-menu-right">
                  {actions.map(([label, action]) => (
                    <button type="button" key={label} onClick={() => { setOpenMenu(""); action(); }}>
                      {label}
                    </button>
                  ))}
                </div>
              )}
            </div>
          ))}
        </div>
      </nav>
      <main key={tab} className={tab === "Home" ? "mh-content ma-page" : "mh-content"}>
        <dialog ref={dialog} className="ma-dialog" aria-labelledby="home-preview">
          <button aria-label="Close" onClick={() => dialog.current.close()}><FiX /></button>
          <h2 id="home-preview">{preview?.title}</h2>
          <small>{preview?.subtitle}</small>
          <p>{preview?.description}</p>
        </dialog>
        {tab === "Home" && !normalizedQuery && <>
          <section className="mh-spotlight">
            <div>
              <span><SiMeta /> Featured connector</span>
              <h2>Meet Muse from Meta</h2>
              <p>Turn customer insights into social posts and emails. See which campaigns bring customers back.</p>
              <button onClick={() => select({
                title: "Muse from Meta",
                subtitle: "Featured connector",
                description: "Use customer interests and campaign history to draft a post or email in Muse. Review the draft with your team, then compare the results with your CRM data.",
              })}>Learn more <FiArrowRight /></button>
            </div>
            <div className="mh-muse" aria-hidden="true">
              <img src="/images/card1.jpg" alt="" />
              <div><SiMeta /> Muse <span>Social post</span><i/><i/><i/></div>
              <b><FiCheck /> Draft ready</b>
            </div>
          </section>
          {renderCatalogSection("Based on your recent Marketplace activity", recentActivity, "Pick up where you left off.")}
          {renderCatalogSection("Most popular", popularCatalog, "Apps and connectors teams are using most.")}
          {renderCatalogSection("What's working for portals like yours", portalCatalog, "Popular tools chosen by teams with similar setups.")}
          {renderCatalogSection("Getting attention today", gettingAttention, "New and noteworthy apps picked by the Marketplace community.")}
          <section className="mh-section mh-collections-section">
            <div className="mh-section-heading"><div><h2>Explore collections to help you get started</h2><p>Curated apps and connectors for the tools your team already uses.</p></div><button type="button" onClick={() => setTab("Apps")}>View all collections <FiArrowRight /></button></div>
            <div className="mh-collection-grid">{collections.map((collection) => <article className="mh-collection-card" key={collection.title}><span className="mh-collection-icon" aria-hidden="true"><FiLayers /></span><h3>{collection.title}</h3><p>{collection.description}</p><ul>{collection.items.map((item) => <li key={item}>{item}</li>)}</ul><button type="button" onClick={() => { setQuery(collection.title.includes("Partner") ? "connector" : "Alchemize Technologies connector"); setTab("Apps"); }}>View collection <FiArrowRight /></button></article>)}</div>
          </section>
          {renderCatalogSection("New arrivals", newArrivals, "Discover the latest additions to the Marketplace.")}
          {renderCatalogSection("Drive efficiency through marketing automation", marketingAutomation, "Connect your marketing tools and automate everyday work.")}
          {renderCatalogSection("Suggestions from how you're using Alchemize Technologies", suggestions, "Helpful integrations selected for your workspace.")}
          <section className="mh-explore-all"><div className="mh-explore-icon" aria-hidden="true"><span>+</span></div><div className="mh-explore-copy"><span className="mh-eyebrow">MARKETPLACE DIRECTORY</span><h2>Explore all products</h2><p>Browse the full Marketplace catalog and find the tools your team needs.</p></div><button type="button" onClick={() => { setTab("Apps"); setQuery(""); }}>See all products <FiArrowRight /></button></section>
        </>}
        {tab === "Apps" && <MarketplaceApps query={normalizedQuery} extras={allMarketplaceApps} />}
        {tab === "Home" && normalizedQuery && <section className="mh-section"><div className="mh-section-heading"><div><h2>{normalizedQuery ? "Search results" : "Explore apps"}</h2><p>Apps to connect your favorite tools to your workspace.</p></div><span className="mh-result-count">{filterItems(allMarketplaceApps).length} products</span></div><div className="mh-product-grid">{filterItems(allMarketplaceApps).map((item) => <AppCard key={item.title} item={item} select={select} />)}</div>{filterItems(allMarketplaceApps).length === 0 && <p className="mh-empty">No apps match "{query}". Try another search.</p>}</section>}
        {tab === "Agents" && <MarketplaceAgents query={normalizedQuery} onBreeze={onBreeze} />}
        {tab === "Workflows" && <WorkflowCatalog query={normalizedQuery} />}
        {tab === "Solutions Partners" && <SolutionsPartners query={normalizedQuery} />}
        {tab === "Templates" && <MarketplaceTemplates query={query} onQueryChange={setQuery} />}
      </main>
    </div>
  );
}

