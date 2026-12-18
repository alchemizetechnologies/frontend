import QuickCreate from "./QuickCreate";
import Tasks from "../crm/Tasks";
import CallingPanel from "./CallingPanel";
import AgentHub from "../developer/AgentHub";
import AlchemizeAcademy from "../developer/AlchemizeAcademy";
import { useEffect, useMemo, useRef, useState } from "react";
import { Link, useNavigate, useParams } from "react-router-dom";
import { authRequest } from "../auth/authApi";
import { readAccountProfiles } from "./accountStorage";
import AccountContact from "./AccountContact";
import Companies from "../crm/companies";
import Deals from "../crm/Deals";
import Segments from "../marketing/Segments";
import Inbox from "../marketing/Inbox";
import Calls from "../crm/Calls";
import Meetings from "../marketing/Meetings";
import MeetingsScheduler from "../developer/MeetingsScheduler";
import ActivityFeed from "../developer/ActivityFeed";
import SalesWorkspace from "../developer/SalesWorkspace";
import ProspectingAgent from "../developer/ProspectingAgent";
import Documents from "../developer/Documents";
import Sequences from "../developer/Sequences";
import Forecasting from "../developer/Forecasting";
import SalesAnalytics from "../developer/SalesAnalytics";
import MessageTemplates from "../marketing/MessageTemplates";
import Snippets from "../marketing/Snippets";
import Playbooks from "../crm/Playbooks";
import Ads from "../marketing/Ads";
import MarketingEvents from "../marketing/MarketingEvents";
import AEO from "../marketing/AEO";
import MarketingEmails from "../marketing/Marketingemails";
import Forms from "../marketing/Forms";
import BuyerIntent from "../marketing/BuyerIntent";
import BrandIdentity from "../marketing/BrandIdentity";
import SEO from "../marketing/SEO";
import Campaigns from "../marketing/Campaigns";
import SocialMedia from "../marketing/SocialMedia";
import Videos from "../developer/Videos";
import Calendar from "../developer/Calendar";
import CalendarPreferences from "../developer/CalendarPreferences";
import CreateUserDrawer from "./CreateUserDrawer";
import Podcasts from "../developer/Podcasts";
import CaseStudies from "../developer/CaseStudies";
import ContentEmbed from "../developer/ContentEmbed";
import ContentRemix from "../developer/ContentRemix";
import LeadScoring from "../marketing/LeadScoring";
import WebTrafficAnalytics from "../marketing/WebTraffic";
import WebsitePages from "../marketing/WebsitePages";
import LandingPages from "../marketing/LandingPages";
import Blog from "../marketing/Blog";
import Memberships from "../marketing/Memberships";
import DesignManager from "../developer/DesignManager";
import Development from "../developer/Development";
import DeveloperChangelog from "../developer/DeveloperChangelog";
import DeveloperDocsHome from "../developer/DeveloperDocsHome";
import ReportsDashboard from "../crm/ReportsDashboard";
import Workflows from "../crm/Workflows";
import StarterUpgrade from "../crm/StarterUpgrade";
import Revenue from "../developer/Revenue";
import Contracts from "../developer/Contracts";
import Invoices from "../developer/Invoices";
import Payments from "../developer/Payments";
import Subscriptions from "../developer/Subscriptions";
import PaymentLinks from "../developer/PaymentLinks";
import RevenueAgent from "../developer/RevenueAgent";
import Quotes from "../developer/Quotes";
import BillingPortal from "../developer/BillingPortal";
import Chatflows from "../developer/Chatflows";
import HelpDesk from "../developer/HelpDesk";
import DataIntegration from "../developer/DataIntegration";
import DataAgent from "../developer/DataAgent";
import CustomerSuccess from "../developer/CustomerSuccess";
import CustomerAgent from "../developer/CustomerAgent";
import KnowledgeBase from "../developer/KnowledgeBase";
import CustomerPortal from "../developer/CustomerPortal";
import CustomerFeedback from "../developer/CustomerFeedback";
import ServiceReports from "../developer/ServiceReports";
import Tickets from "../crm/Tickets";
import Products from "../crm/Products";
import Orders from "../crm/Orders";
import MarketplaceHome from "./MarketplaceHome";
import "./AccountsDashboard.css";
import "./MoreMenu.css";

const START_GUIDES = [
  {
    id: "marketing",
    label: "Marketing Guide",
    title: "Your Marketing tools progress",
    baseProgress: 40,
    aiTip: "Authenticate your sending domain to support email deliverability.",
    tasks: [
      {
        id: "mkt-1",
        title: "Connect your email sending domain",
        desc: "Authenticate your domain to improve deliverability and inbox placement",
        progress: 65,
        time: "About 6 minutes left",
      },
      {
        id: "mkt-2",
        title: "Create your first lead capture form",
        desc: "Embed a high-converting form on your website to auto-sync contacts",
        progress: 15,
        time: "About 4 minutes left",
      },
    ],
  },
  {
    id: "sales",
    label: "Sales Guide",
    title: "Your Sales tools progress",
    baseProgress: 25,
    aiTip: "Customize your deal stages to reflect your actual sales process.",
    tasks: [
      {
        id: "sls-1",
        title: "Customize your deal pipeline",
        desc: "Set up stages that match your sales process and forecast revenue",
        progress: 40,
        time: "About 8 minutes left",
      },
    ],
  },
  {
    id: "service",
    label: "Customer Service Guide",
    title: "Your Customer Service tools progress",
    baseProgress: 18,
    aiTip: "Start by importing existing contacts and organizing your support inbox.",
    tasks: [
      {
        id: "srv-1",
        title: "Set up the basics",
        desc: "Import your contacts, invite teammates, and understand alchemizetechnologies properties",
        progress: 28,
        time: "About 11 minutes left",
      },
      {
        id: "srv-2",
        title: "Connect a shared support inbox",
        desc: "Route customer emails directly into your team ticketing queue",
        progress: 10,
        time: "About 5 minutes left",
      },
    ],
  },
  {
    id: "content",
    label: "Content Guide",
    title: "Your Content tools progress",
    baseProgress: 10,
    aiTip: "Start with a pre-built theme to simplify your first landing page.",
    tasks: [
      {
        id: "cnt-1",
        title: "Create your first website page",
        desc: "Launch a responsive page using drag-and-drop themes and modules",
        progress: 15,
        time: "About 9 minutes left",
      },
    ],
  },
  {
    id: "revenue",
    label: "Revenue Guide",
    title: "Your Revenue tools progress",
    baseProgress: 0,
    aiTip: "Enable payment links to collect one-time or recurring payments without code.",
    tasks: [
      {
        id: "rev-1",
        title: "Configure billing and quotes",
        desc: "Set up recurring billing items and shareable payment links",
        progress: 0,
        time: "About 10 minutes left",
      },
    ],
  },
];

const NOTIFICATION_PREVIEWS = [
  { id: "deal-mention", label: "View deal", message: <>Alex Smith mentioned you on the deal <strong>“Acme Corp”</strong></>, icon: "@", destination: "deals" },
  { id: "contact-assigned", label: "View contact", message: <>John Taylor assigned you the contact <strong>“Jessica Lee”</strong></>, icon: "↗", destination: "contacts" },
];

const MORE_MENU_CATEGORIES = [
  {
    id: "crm",
    label: "CRM",
    items: [
      { label: "Contacts", pinned: true },
      { label: "Companies", pinned: true },
      { label: "Deals", pinned: true },
      { label: "Tickets", pinned: false },
      { label: "Products", pinned: false },
      { label: "Orders", pinned: false },
      { label: "Segments", pinned: true },
      { label: "Inbox", pinned: false },
      { label: "Calls", pinned: false },
      { label: "Meetings", pinned: false },
      { label: "Tasks", pinned: true },
      { label: "Message Templates", pinned: false },
      { label: "Snippets", pinned: false },
      { label: "Playbooks", locked: true, divider: true },
    ],
  },
  {
    id: "marketing",
    label: "Marketing",
    items: [
      { label: "AEO", pinned: true },
      { label: "Marketing Emails", pinned: true },
      { label: "Ads", pinned: false },
      { label: "Events", pinned: false },
      { label: "Forms", pinned: true },
      { label: "Buyer Intent", pinned: false },
      { label: "Brand", pinned: false },
      { label: "SEO", locked: true, divider: true },
      { label: "Campaigns", locked: true },
      { label: "Social", locked: true },
      { label: "Lead Scoring", locked: true },
      { label: "Web Traffic Analytics", locked: true },
    ],
  },
  {
    id: "content",
    label: "Content",
    items: [
      { label: "Website Pages", pinned: true },
      { label: "Landing Pages", pinned: false },
      { label: "Blog", pinned: true },
      { label: "Memberships", pinned: false },
      { label: "Design Manager", pinned: false },
      { label: "Videos", locked: true, divider: true },
      { label: "Podcasts", locked: true },
      { label: "Case Studies", locked: true },
      { label: "Embeds", locked: true },
      { label: "Remix", locked: true },
    ],
  },
  {
    id: "sales", label: "Sales", items: [
      { label: "Calendar", new: true },
      { label: "Meetings Scheduler" },
      { label: "Activity Feed" },
      { label: "Sales Workspace", locked: true, divider: true },
      { label: "Prospecting Agent", locked: true },
      { label: "Documents", locked: true },
      { label: "Sequences", locked: true },
      { label: "Forecast", locked: true },
      { label: "Sales Analytics", locked: true },
    ],
  },
  {
    id: "revenue", label: "Revenue", items: [
      { label: "Revenue Overview" }, { label: "Contracts" },
      { label: "Invoices" }, { label: "Payments" },
      { label: "Subscriptions" }, { label: "Payment Links" },
      { label: "Revenue Agent", beta: true },
      { label: "Quotes", locked: true, divider: true },
      { label: "Billing Portal", locked: true },
    ],
  },
  {
    id: "service", label: "Service", items: [
      { label: "Chatflows" }, { label: "Help Desk", locked: true, divider: true },
      { label: "Customer Success", locked: true }, { label: "Customer Agent", locked: true },
      { label: "Knowledge Base", locked: true }, { label: "Customer Portal", locked: true },
      { label: "Feedback Surveys", locked: true }, { label: "Service Analytics", locked: true },
    ],
  },
  {
    id: "data", label: "Data Management", items: [
      { label: "Data Integration" },
      { label: "Data Agent" },
      { label: "Event Management" }, { label: "Data Model" }, { label: "Data Enrichment" },
      { label: "Data Quality", locked: true, divider: true }, { label: "Data Studio", locked: true },
    ],
  },
  {
    id: "agents", label: "Agents", items: [
      { label: "Context" }, { label: "Agent Marketplace" }, { label: "Agent Hub", locked: true, divider: true },
    ],
  },
  { id: "automation", label: "Automation", items: [{ label: "Workflows", locked: true }] },
  { id: "reporting", label: "Reporting", items: [{ label: "Dashboards", pinned: true }, { label: "Reports" }] },
  { id: "development", label: "Development", direct: "development", items: [] },
];

// Main sidebar structure (rendered from data so every item is styled the same way)
const RAIL_ITEMS = [
  { kind: "link", key: "home", label: "Home", icon: "home" },
  { kind: "divider" },
  { kind: "link", key: "contacts", label: "Contacts", icon: "contacts" },
  { kind: "link", key: "companies", label: "Companies", icon: "companies" },
  { kind: "link", key: "deals", label: "Deals", icon: "deals" },
  { kind: "link", key: "segments", label: "Segments", icon: "segments" },
  { kind: "group", label: "Marketing" },
  { kind: "link", key: "aeo", label: "AEO", icon: "aeo" },
  { kind: "link", key: "emails", label: "Marketing Emails", icon: "email" },
  { kind: "link", key: "forms", label: "Forms", icon: "forms" },
  { kind: "link", key: "campaigns", label: "Campaigns", icon: "campaigns", badge: true },
  { kind: "group", label: "Content" },
  { kind: "link", key: "pages", label: "Website Pages", icon: "pages" },
  { kind: "link", key: "blog", label: "Blog", icon: "blog" },
  { kind: "group", label: "Platform" },
  { kind: "link", key: "dashboards", label: "Dashboards", icon: "dashboards" },
  { kind: "link", key: "workflows", label: "Workflows", icon: "workflows", badge: true },
];

const GUIDE_ICONS = {
  marketing: "aeo",
  sales: "deals",
  service: "heart",
  content: "pages",
  revenue: "deals",
};

// Keep sidebar, search and More menu on the same navigation keys.
const DEVELOPMENT_PAGES = {"development overview": "Overview", "development projects": "Projects", "development legacy apps": "Legacy Apps", "development mcp connectors": "MCP Connectors", "development design manager": "Design Manager", "development logs": "Logs", "development api call usage": "API Call Usage", "development log drains": "Log Drains", "development personal access key": "Personal Access Key", "development developer api key": "Developer API Key", "development service keys": "Service Keys", "development test accounts": "Test Accounts", "development domain": "Domain", "development migrations": "Migrations", "development marketplace listings": "Marketplace Listings", "development technology partner": "Technology Partner"};
const NAV_ALIASES = {
  "marketing emails": "emails",
  "website pages": "pages",
  "marketing events": "events",
  "all forms": "forms",
  "revenue overview": "revenue hub",
};
const navKey = (label) => {
  const key = label.trim().toLowerCase();
  return NAV_ALIASES[key] || key;
};
const NAV_LABELS = Object.fromEntries(
  MORE_MENU_CATEGORIES.flatMap((category) =>
    category.items.map((item) => [(item.key || navKey(item.label)), item.label])
  )
);

function UnavailablePage({ page, onBack }) {
  return (
    <section className="hs-panel" style={{ padding: 24 }}>
      <h1>{NAV_LABELS[page] || page}</h1>
      <p>This page is not connected yet.</p>
      <button type="button" className="hs-gradient-cta" onClick={onBack}>
        Back to Home
      </button>
    </section>
  );
}

function MorePin() {
  return <svg width="15" height="15" viewBox="0 0 16 16" fill="none" aria-hidden="true"><path d="m9 2 5 5-2 1-2-1-3 3v2l-2-2-3 3 3-3-2-2h2l3-3-1-2Z" stroke="currentColor" strokeWidth="1" strokeLinejoin="round" strokeLinecap="round" /></svg>;
}

function NotificationEmptyState({ title, description }) {
  return (
    <div className="hs-notification-empty-state">
      <svg className="hs-notification-empty-art" viewBox="0 0 120 120" aria-hidden="true">
        <circle cx="43" cy="43" r="23" fill="none" stroke="#147f79" strokeWidth="2" />
        <circle cx="77" cy="43" r="23" fill="none" stroke="#ff7049" strokeWidth="2" />
        <circle cx="43" cy="77" r="23" fill="none" stroke="#147f79" strokeWidth="2" />
        <circle cx="77" cy="77" r="23" fill="none" stroke="#ff7049" strokeWidth="2" />
        <path d="M60 47v26M47 60h26" stroke="#a73587" strokeWidth="2" strokeLinecap="round" />
        <path d="M38 38v10m-5-5h10M82 38v10m-5-5h10M38 72v10m-5-5h10M82 72v10m-5-5h10" stroke="#dd5b3f" strokeWidth="1.5" strokeLinecap="round" />
      </svg>
      <h3>{title}</h3>
      <p>{description}</p>
    </div>
  );
}

function HelpCenterPanel({ context, onClose, onChat }) {
  const [query, setQuery] = useState("");
  const [expanded, setExpanded] = useState(false);
  const [selectedVideo, setSelectedVideo] = useState(null);
  const panelRef = useRef(null);
  const videos = [
    { id: "profile", title: "Set up your profile preferences", duration: "1 minute", tint: "mint", summary: "Update your profile details, language, and workspace defaults." },
    { id: "notifications", title: "Manage your notification preferences", duration: "3 minutes", tint: "blue", summary: "Choose which activity notifications you want to see." },
    { id: "permissions", title: "Understanding workspace permissions", duration: "6 minutes", tint: "lavender", summary: "Learn how roles and access work across your workspace." },
  ];
  const filteredVideos = videos.filter((video) => video.title.toLowerCase().includes(query.toLowerCase()));
  useEffect(() => {
    const closeOnEscape = (event) => { if (event.key === "Escape") onClose(); };
    document.addEventListener("keydown", closeOnEscape);
    return () => document.removeEventListener("keydown", closeOnEscape);
  }, [onClose]);
  return (
    <aside ref={panelRef} className={`hs-help-center ${expanded ? "is-expanded" : ""}`} role="dialog" aria-label="Help Center">
      <header className="hs-help-header">
        <span className="hs-help-grip" aria-hidden="true">⠿</span>
        <h2>Help Center</h2>
        <div>
          <button type="button" aria-label={expanded ? "Minimize Help Center" : "Expand Help Center"} title={expanded ? "Minimize" : "Expand"} onClick={() => setExpanded((value) => !value)}>{expanded ? "↙" : "⛶"}</button>
          <button type="button" aria-label="Close Help Center" title="Close" onClick={onClose}>×</button>
        </div>
      </header>
      <div className="hs-help-scroll">
        <section className="hs-academy-section">
          <strong className="hs-academy-brand"><span aria-hidden="true">✦</span> alchemizetechnologies Academy</strong>
          <label className="hs-help-search">
            <span className="hs-sr-only">Search help videos</span>
            <input value={query} onChange={(event) => setQuery(event.target.value)} placeholder="What would you like to learn?" />
            <span aria-hidden="true">⌕</span>
          </label>
          <h3>Videos related to: <b>{context}</b></h3>
          {filteredVideos.length ? <div className="hs-help-videos">
            {filteredVideos.map((video) => (
              <button type="button" className={`hs-help-video ${selectedVideo === video.id ? "is-selected" : ""}`} key={video.id} onClick={() => setSelectedVideo((current) => current === video.id ? null : video.id)}>
                <span className={`hs-help-thumbnail ${video.tint}`} aria-hidden="true"><span>▶</span></span>
                <span className="hs-help-video-copy"><strong>{video.title}</strong><span>Video <i /> {video.duration}</span></span>
              </button>
            ))}
          </div> : <p className="hs-help-no-results">No videos match “{query}”. Try another search.</p>}
          {selectedVideo && <div className="hs-help-video-detail"><strong>{videos.find((video) => video.id === selectedVideo)?.title}</strong><p>{videos.find((video) => video.id === selectedVideo)?.summary}</p><small>Video preview is available in this local demo.</small></div>}
          <button type="button" className="hs-help-academy-link" onClick={() => setSelectedVideo("profile")}>Go to alchemizetechnologies Academy home <span aria-hidden="true">↗</span></button>
        </section>
        <section className="hs-help-support">
          <h3>Support</h3>
          <button type="button" onClick={onChat}><span className="hs-help-support-icon" aria-hidden="true">✦</span>Start a chat</button>
        </section>
      </div>
    </aside>
  );
}

function NavIcon({ type }) {
  switch (type) {
    case "home":
      return (
        <svg viewBox="0 0 24 24" className="hs-ico">
          <path
            d="M3.5 10.5 12 3.5l8.5 7V19.5a1.5 1.5 0 0 1-1.5 1.5H14.5v-5.5h-5V21H5a1.5 1.5 0 0 1-1.5-1.5v-9Z"
            className="hs-ico-fill"
          />
          <path d="M3.5 10.5 12 3.5l8.5 7V19.5a1.5 1.5 0 0 1-1.5 1.5H14.5v-5.5h-5V21H5a1.5 1.5 0 0 1-1.5-1.5v-9Z" />
        </svg>
      );
    case "contacts":
      return (
        <svg viewBox="0 0 24 24" className="hs-ico">
          <rect x="4" y="3" width="16" height="18" rx="3" className="hs-ico-fill" />
          <rect x="4" y="3" width="16" height="18" rx="3" />
          <circle cx="12" cy="9.2" r="2.6" />
          <path d="M7.8 17c.9-2.1 2.3-3.1 4.2-3.1s3.3 1 4.2 3.1" />
        </svg>
      );
    case "companies":
      return (
        <svg viewBox="0 0 24 24" className="hs-ico">
          <rect x="3.5" y="3.5" width="10.5" height="17" rx="2" className="hs-ico-fill" />
          <rect x="3.5" y="3.5" width="10.5" height="17" rx="2" />
          <path d="M14 9.5h5a1.5 1.5 0 0 1 1.5 1.5v9.5H14M7.5 7.5h2.5M7.5 11.5h2.5M7.5 15.5h2.5" />
        </svg>
      );
    case "deals":
      return (
        <svg viewBox="0 0 24 24" className="hs-ico">
          <circle cx="12" cy="12" r="8.5" className="hs-ico-fill" />
          <circle cx="12" cy="12" r="8.5" />
          <path d="M12 7v10M14.6 9.6c0-1.1-1.1-1.9-2.6-1.9s-2.6.8-2.6 1.9 1.1 1.6 2.6 2 2.6.9 2.6 2.1-1.1 1.9-2.6 1.9-2.6-.8-2.6-1.9" />
        </svg>
      );
    case "segments":
      return (
        <svg viewBox="0 0 24 24" className="hs-ico">
          <rect x="4" y="4" width="16" height="16" rx="3" className="hs-ico-fill" />
          <rect x="4" y="4" width="16" height="16" rx="3" />
          <path d="M8 8.8h8M8 12.2h5.5M8 15.6h3.5" />
          <circle cx="16.5" cy="15.5" r="1.5" fill="currentColor" stroke="none" />
        </svg>
      );
    case "aeo":
      return (
        <svg viewBox="0 0 24 24" className="hs-ico">
          <path d="M4.5 13.5V9.2l11-4.2v12.5l-11-4Z" className="hs-ico-fill" />
          <path d="M4.5 13.5V9.2l11-4.2v12.5l-11-4Z" />
          <path d="M18.2 8.5a4.2 4.2 0 0 1 0 5.5M7.2 14.6l1.4 4.6" />
        </svg>
      );
    case "email":
      return (
        <svg viewBox="0 0 24 24" className="hs-ico">
          <rect x="3" y="5" width="18" height="14" rx="2.5" className="hs-ico-fill" />
          <rect x="3" y="5" width="18" height="14" rx="2.5" />
          <path d="m3.8 6.8 8.2 5.8 8.2-5.8" />
        </svg>
      );
    case "forms":
      return (
        <svg viewBox="0 0 24 24" className="hs-ico">
          <rect x="4.5" y="3" width="15" height="18" rx="2.5" className="hs-ico-fill" />
          <rect x="4.5" y="3" width="15" height="18" rx="2.5" />
          <path d="M8 8h8M8 12h8M8 16h4.5" />
          <circle cx="15.5" cy="16" r="1.2" fill="currentColor" stroke="none" />
        </svg>
      );
    case "campaigns":
      return (
        <svg viewBox="0 0 24 24" className="hs-ico">
          <circle cx="12" cy="12" r="8.5" className="hs-ico-fill" />
          <circle cx="12" cy="12" r="8.5" />
          <circle cx="12" cy="12" r="4.5" />
          <circle cx="12" cy="12" r="1.5" fill="currentColor" stroke="none" />
        </svg>
      );
    case "pages":
      return (
        <svg viewBox="0 0 24 24" className="hs-ico">
          <rect x="3" y="4" width="18" height="16" rx="2.5" className="hs-ico-fill" />
          <rect x="3" y="4" width="18" height="16" rx="2.5" />
          <path d="M3 9h18M8.5 4v5" />
        </svg>
      );
    case "blog":
      return (
        <svg viewBox="0 0 24 24" className="hs-ico">
          <path d="M5 4h10.5L19 7.5V19a1.5 1.5 0 0 1-1.5 1.5H5A1.5 1.5 0 0 1 3.5 19V5.5A1.5 1.5 0 0 1 5 4Z" className="hs-ico-fill" />
          <path d="M5 4h10.5L19 7.5V19a1.5 1.5 0 0 1-1.5 1.5H5A1.5 1.5 0 0 1 3.5 19V5.5A1.5 1.5 0 0 1 5 4Z" />
          <path d="M7.5 10h7.5M7.5 13.8h7.5M7.5 17.5h4.5" />
        </svg>
      );
    case "dashboards":
      return (
        <svg viewBox="0 0 24 24" className="hs-ico">
          <rect x="3.5" y="3.5" width="7" height="8" rx="1.8" className="hs-ico-fill" />
          <rect x="3.5" y="3.5" width="7" height="8" rx="1.8" />
          <rect x="13.5" y="3.5" width="7" height="5" rx="1.8" />
          <rect x="13.5" y="11.5" width="7" height="9" rx="1.8" className="hs-ico-fill" />
          <rect x="13.5" y="11.5" width="7" height="9" rx="1.8" />
          <rect x="3.5" y="14.5" width="7" height="6" rx="1.8" />
        </svg>
      );
    case "workflows":
      return (
        <svg viewBox="0 0 24 24" className="hs-ico">
          <rect x="8.8" y="3" width="6.4" height="4.4" rx="1.3" className="hs-ico-fill" />
          <rect x="8.8" y="3" width="6.4" height="4.4" rx="1.3" />
          <rect x="3" y="16.6" width="6.2" height="4.4" rx="1.3" />
          <rect x="14.8" y="16.6" width="6.2" height="4.4" rx="1.3" />
          <path d="M12 7.4v4.6M6.1 16.6v-2.6a2 2 0 0 1 2-2h7.8a2 2 0 0 1 2 2v2.6" />
        </svg>
      );
    case "plus":
      return (
        <svg viewBox="0 0 24 24" className="hs-ico">
          <path d="M12 5v14M5 12h14" />
        </svg>
      );
    case "phone":
      return (
        <svg viewBox="0 0 24 24" className="hs-ico">
          <path d="M6.5 4h3.2l1.4 3.8-2.1 1.6a13.5 13.5 0 0 0 5.6 5.6l1.6-2.1L20 14.3v3.2a1.8 1.8 0 0 1-2 1.8A14.5 14.5 0 0 1 4.7 6 1.8 1.8 0 0 1 6.5 4Z" />
        </svg>
      );
    case "store":
      return (
        <svg viewBox="0 0 24 24" className="hs-ico">
          <path d="M4 9.5 5.5 4.5h13L20 9.5a2.5 2.5 0 0 1-4 2 2.5 2.5 0 0 1-4 0 2.5 2.5 0 0 1-4 0 2.5 2.5 0 0 1-4-2Z" />
          <path d="M5.5 12v7.5h13V12M10 19.5v-4.5h4v4.5" />
        </svg>
      );
    case "help":
      return (
        <svg viewBox="0 0 24 24" className="hs-ico">
          <circle cx="12" cy="12" r="8.5" />
          <path d="M9.6 9.4a2.5 2.5 0 0 1 4.8.8c0 1.7-2.4 2.1-2.4 3.6" />
          <circle cx="12" cy="17" r="1" fill="currentColor" stroke="none" />
        </svg>
      );
    case "settings":
      return (
        <svg viewBox="0 0 24 24" className="hs-ico">
          <circle cx="12" cy="12" r="3.2" />
          <path d="M19.4 15a1.6 1.6 0 0 0 .3 1.8l.1.1a2 2 0 1 1-2.8 2.8l-.1-.1a1.6 1.6 0 0 0-1.8-.3 1.6 1.6 0 0 0-1 1.5V21a2 2 0 1 1-4 0v-.2a1.6 1.6 0 0 0-1-1.5 1.6 1.6 0 0 0-1.8.3l-.1.1a2 2 0 1 1-2.8-2.8l.1-.1a1.6 1.6 0 0 0 .3-1.8 1.6 1.6 0 0 0-1.5-1H3a2 2 0 1 1 0-4h.2a1.6 1.6 0 0 0 1.5-1 1.6 1.6 0 0 0-.3-1.8l-.1-.1a2 2 0 1 1 2.8-2.8l.1.1a1.6 1.6 0 0 0 1.8.3h.1a1.6 1.6 0 0 0 1-1.5V3a2 2 0 1 1 4 0v.2a1.6 1.6 0 0 0 1 1.5 1.6 1.6 0 0 0 1.8-.3l.1-.1a2 2 0 1 1 2.8 2.8l-.1.1a1.6 1.6 0 0 0-.3 1.8v.1a1.6 1.6 0 0 0 1.5 1H21a2 2 0 1 1 0 4h-.2a1.6 1.6 0 0 0-1.5 1Z" />
        </svg>
      );
    case "bell":
      return (
        <svg viewBox="0 0 24 24" className="hs-ico">
          <path d="M6.5 16.5h11l-1.2-2.2V10a4.3 4.3 0 1 0-8.6 0v4.3l-1.2 2.2Z" />
          <path d="M10 19a2.2 2.2 0 0 0 4 0" />
        </svg>
      );
    case "credits":
      return (
        <svg viewBox="0 0 24 24" className="hs-ico">
          <circle cx="8.5" cy="12" r="5.5" />
          <circle cx="15.5" cy="12" r="5.5" />
          <path d="M10.5 9.5h3M10.5 14.5h3" />
        </svg>
      );
    case "spark":
      return (
        <svg viewBox="0 0 24 24" className="hs-ico">
          <path
            d="M12 3.5 14 9l5.5 2-5.5 2-2 5.5-2-5.5L4.5 11 10 9l2-5.5Z"
            fill="currentColor"
            stroke="none"
          />
          <circle cx="18.5" cy="5.5" r="1.3" fill="currentColor" stroke="none" />
        </svg>
      );
    case "bolt":
      return (
        <svg viewBox="0 0 24 24" className="hs-ico hs-ico-lg">
          <path
            d="M13.2 2.8 5.5 13.5h5.8l-1 7.7 8.2-10.7h-5.8l.5-7.7Z"
            fill="#ffb703"
            stroke="#e85d04"
            strokeWidth="1.5"
          />
        </svg>
      );
    case "heart":
      return (
        <svg viewBox="0 0 24 24" className="hs-ico">
          <path
            d="M12 20.2s-7-4.4-8.8-8.8C1.9 8.2 4.2 5 7.5 5c1.9 0 3.5 1 4.5 2.4C13 6 14.6 5 16.5 5c3.3 0 5.6 3.2 4.3 6.4-1.8 4.4-8.8 8.8-8.8 8.8Z"
            fill="#ff6b57"
            stroke="#ff6b57"
          />
        </svg>
      );
    case "users":
      return (
        <svg viewBox="0 0 24 24" className="hs-ico">
          <circle cx="9.5" cy="8.5" r="3" />
          <path d="M4 18.5c.8-2.6 2.8-4 5.5-4s4.7 1.4 5.5 4" />
          <path d="M16.5 6.5a2.5 2.5 0 0 1 0 4.8M18.5 14.8c1.6.5 2.7 1.7 3.2 3.7" />
        </svg>
      );
    case "pin":
      return (
        <svg viewBox="0 0 24 24" className="hs-ico hs-ico-sm">
          <path
            d="M14.5 4.5 19.5 9.5l-2 2-1.8-.6-3.7 3.7.6 2.4-1.5 1.5-3.3-3.3-3.8 3.8-.8-.8 3.8-3.8-3.3-3.3 1.5-1.5 2.4.6 3.7-3.7-.6-1.8 2-2Z"
            fill="currentColor"
            stroke="none"
          />
        </svg>
      );
    default:
      return null;
  }
}

export default function WorkspaceDashboard({ pricingRoute = false, initialNav = "home" }) {
  const { accountNumber, downloadTab } = useParams();
  const downloadsRoute = downloadTab === "modules" || downloadTab === "themes";
  const navigate = useNavigate();
  const [activeGuideId, setActiveGuideId] = useState("service");
  const [navigation, setActiveNav] = useState(pricingRoute ? "pricing" : downloadsRoute ? "calendar preferences" : initialNav);
  const creating = typeof navigation === "object";
  const activeNav = creating ? navigation.page : navigation;
  const [moreOpen, setMoreOpen] = useState(false);
  const [activeMoreCat, setActiveMoreCat] = useState("crm");
  const [sidebarCompact, setSidebarCompact] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");
  const [searchFocused, setSearchFocused] = useState(false);
  const [checkedTasks, setCheckedTasks] = useState({});
  const [connectedApps, setConnectedApps] = useState({});
  const [breezeOpen, setBreezeOpen] = useState(false);
  const [accountOpen, setAccountOpen] = useState(false);
  const [classicUser, setClassicUser] = useState(false);
  const [creatingUser, setCreatingUser] = useState(false);
  const [creditsOpen, setCreditsOpen] = useState(false);
  const [creditsHelpOpen, setCreditsHelpOpen] = useState(false);
  const [notificationsOpen, setNotificationsOpen] = useState(false);
  const [helpCenterOpen, setHelpCenterOpen] = useState(false);
  const [marketplaceTab, setMarketplaceTab] = useState("Solutions Partners");
  const openMarketplace = (tab) => {
    setMarketplaceTab(tab);
    setMarketplaceMenuOpen(false);
    setBreezeOpen(false);
    setActiveNav("marketplace");
  };
  const openMarketplaceApps = () => openMarketplace("Apps");
  const [marketplaceMenuOpen, setMarketplaceMenuOpen] = useState(false);
  const [preferencesInitialItem, setPreferencesInitialItem] = useState(downloadsRoute ? "Marketplace Downloads" : "General");
  const [profileVisit, setProfileVisit] = useState(0);
  const viewingDownloads = activeNav === "calendar preferences" && preferencesInitialItem === "Marketplace Downloads";
  useEffect(() => {
    if ((downloadsRoute && !viewingDownloads) || (pricingRoute && activeNav !== "pricing")) {
      navigate("/workspace/" + accountNumber + "/dashboard", { replace: true });
    }
  }, [downloadsRoute, viewingDownloads, pricingRoute, activeNav, accountNumber, navigate]);
  const [notificationTab, setNotificationTab] = useState("Unread");
  const [trashedNotificationIds, setTrashedNotificationIds] = useState([]);
  const [signOutError, setSignOutError] = useState("");
  const [setupPrompt, setSetupPrompt] = useState("");
  const [setupMessages, setSetupMessages] = useState([]);
  const [homeScrollProgress, setHomeScrollProgress] = useState(0);
  const [homeHasScrolled, setHomeHasScrolled] = useState(false);

  const searchInputRef = useRef(null);
  const homeSheetRef = useRef(null);
  const railScrollRef = useRef(null);
  const railAutoScrollRef = useRef({ frame: null, direction: 0, lastTime: null });
  const moreRef = useRef(null);
  const flyoutRef = useRef(null);
  const moreItemsRef = useRef(null);
  const accountRef = useRef(null);
  const creditsRef = useRef(null);
  const notificationsRef = useRef(null);
  const marketplaceRef = useRef(null);
  const handleSignOut = async () => {
    setSignOutError("");
    try {
      await authRequest("/logout");
      navigate("/dashboard", { replace: true });
    } catch (error) {
      setSignOutError(error instanceof Error ? error.message : "Could not sign out. Please try again.");
    }
  };
  const [moreScroll, setMoreScroll] = useState({ up: false, down: false });
  const measureMore = () => {
    const el = moreItemsRef.current;
    if (el) setMoreScroll({ up: el.scrollTop > 2, down: el.scrollTop + el.clientHeight < el.scrollHeight - 2 });
  };

  const [scrollState, setScrollState] = useState({
    canScrollUp: false,
    canScrollDown: true,
  });

  const profiles = readAccountProfiles();
  const matchedProfile = Object.values(profiles).find(
    (p) => String(p.accountNumber) === String(accountNumber)
  );
  const companyName =
    matchedProfile?.companyName ||
    localStorage.getItem("companyName") ||
    "Alchemize Technologies";
  const ownerName =
    matchedProfile?.fullName ||
    matchedProfile?.name ||
    matchedProfile?.ownerName ||
    matchedProfile?.userName ||
    "Account owner";
  const ownerEmail = matchedProfile?.email || matchedProfile?.userEmail || "";

  const activeGuide =
    START_GUIDES.find((g) => g.id === activeGuideId) || START_GUIDES[2];

  const activeMoreCategory =
    MORE_MENU_CATEGORIES.find((c) => c.id === activeMoreCat) ||
    MORE_MENU_CATEGORIES[0];

  function sendSetupPrompt(e) {
    e.preventDefault();
    const question = setupPrompt.trim();
    if (!question) return;
    const next = activeGuide.tasks.find((t) => !checkedTasks[t.id]);
    setSetupMessages((old) => [
      ...old,
      { role: "You", text: question },
      {
        role: "Setup guide (demo)",
        text: next
          ? `Next recommended step: ${next.title}. ${next.desc}. Use the checklist above to track your progress.`
          : "All tasks in this guide are marked complete. Choose another guide to continue.",
      },
    ]);
    setSetupPrompt("");
  }

  const currentGuideProgress = useMemo(() => {
    const total = activeGuide.tasks.length;
    if (!total) return activeGuide.baseProgress;
    const completedCount = activeGuide.tasks.filter(
      (t) => checkedTasks[t.id]
    ).length;
    if (completedCount === total) return 100;
    const gain = Math.round(
      ((100 - activeGuide.baseProgress) * completedCount) / total
    );
    return Math.min(100, activeGuide.baseProgress + gain);
  }, [activeGuide, checkedTasks]);

  const overallSetupPct = useMemo(() => {
    const allTasks = START_GUIDES.flatMap((g) => g.tasks);
    const done = allTasks.filter((t) => checkedTasks[t.id]).length;
    return Math.min(100, 22 + Math.round((done / allTasks.length) * 78));
  }, [checkedTasks]);

  const searchResults = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    if (!q) return [];
    const results = [];

    START_GUIDES.forEach((g) => {
      if (g.label.toLowerCase().includes(q)) {
        results.push({
          type: "Guide",
          label: g.label,
          action: () => {
            setActiveNav("home");
            setActiveGuideId(g.id);
          },
        });
      }
      g.tasks.forEach((t) => {
        if (t.title.toLowerCase().includes(q)) {
          results.push({
            type: "Task",
            label: t.title,
            action: () => {
              setActiveNav("home");
              setActiveGuideId(g.id);
            },
          });
        }
      });
    });

    MORE_MENU_CATEGORIES.forEach((cat) => {
      if (cat.direct && cat.label.toLowerCase().includes(q)) results.push({ type: "Navigation", label: cat.label, action: () => setActiveNav(cat.direct) });
      cat.items.forEach((item) => {
        if (item.label.toLowerCase().includes(q)) {
          results.push({
            type: cat.label,
            label: item.label,
            action: () => setActiveNav((item.key || navKey(item.label))),
          });
        }
      });
    });

    return results.filter((item, index, all) => all.findIndex((other) => other.label === item.label) === index).slice(0, 6);
  }, [searchQuery]);

  useEffect(() => {
    const onKeyDown = (e) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        searchInputRef.current?.focus();
      } else if (e.key === "Escape") {
        setSearchFocused(false);
        setBreezeOpen(false);
        setMoreOpen(false);
        setAccountOpen(false);
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, []);

  const handleRailScroll = () => {
    const el = railScrollRef.current;
    if (!el) return;
    const { scrollTop, scrollHeight, clientHeight } = el;
    const nextState = {
      canScrollUp: scrollTop > 10,
      canScrollDown: scrollTop + clientHeight < scrollHeight - 10,
    };
    setScrollState((previous) => (
      previous.canScrollUp === nextState.canScrollUp
      && previous.canScrollDown === nextState.canScrollDown
        ? previous
        : nextState
    ));
  };

  useEffect(() => {
    handleRailScroll();
  }, [homeHasScrolled, sidebarCompact]);

  const scrollRailTo = (direction) => {
    const el = railScrollRef.current;
    if (!el) return;
    el.scrollBy({ top: direction === "down" ? 180 : -180, behavior: "smooth" });
  };

  const stopRailAutoScroll = () => {
    const loop = railAutoScrollRef.current;
    loop.direction = 0;
    loop.lastTime = null;
    if (loop.frame !== null) cancelAnimationFrame(loop.frame);
    loop.frame = null;
  };

  const startRailAutoScroll = (direction) => {
    stopRailAutoScroll();
    if (window.matchMedia?.("(prefers-reduced-motion: reduce)").matches) return;

    const loop = railAutoScrollRef.current;
    loop.direction = direction === "down" ? 1 : -1;
    const step = (timestamp) => {
      const el = railScrollRef.current;
      if (!el || !loop.direction) {
        stopRailAutoScroll();
        return;
      }

      const elapsed = loop.lastTime === null ? 0 : Math.min(timestamp - loop.lastTime, 50);
      loop.lastTime = timestamp;
      el.scrollBy({
        top: loop.direction * elapsed * 0.18,
        behavior: "instant",
      });

      const reachedEnd = loop.direction > 0
        ? el.scrollTop + el.clientHeight >= el.scrollHeight - 1
        : el.scrollTop <= 0;
      if (reachedEnd) {
        stopRailAutoScroll();
        handleRailScroll();
        return;
      }

      loop.frame = requestAnimationFrame(step);
    };

    loop.frame = requestAnimationFrame(step);
  };

  useEffect(() => () => {
    const loop = railAutoScrollRef.current;
    loop.direction = 0;
    if (loop.frame !== null) cancelAnimationFrame(loop.frame);
  }, []);

  // "More" flyout: close on outside click
  useEffect(() => {
    if (!moreOpen) return;
    const closeOutside = (event) => {
      if (
        !flyoutRef.current?.contains(event.target) &&
        !moreRef.current?.contains(event.target)
      ) {
        setMoreOpen(false);
      }
    };
    document.addEventListener("pointerdown", closeOutside);
    return () => document.removeEventListener("pointerdown", closeOutside);
  }, [moreOpen]);

  // Account menu: close on outside click
  useEffect(() => {
    if (!accountOpen) return;
    const closeOutside = (event) => {
      if (!accountRef.current?.contains(event.target)) setAccountOpen(false);
    };
    document.addEventListener("pointerdown", closeOutside);
    return () => document.removeEventListener("pointerdown", closeOutside);
  }, [accountOpen]);

  useEffect(() => {
    if (!creditsOpen) return;
    const closeOutside = (event) => {
      if (!creditsRef.current?.contains(event.target)) {
        setCreditsOpen(false);
        setCreditsHelpOpen(false);
      }
    };
    document.addEventListener("pointerdown", closeOutside);
    return () => document.removeEventListener("pointerdown", closeOutside);
  }, [creditsOpen]);

  useEffect(() => {
    if (!notificationsOpen) return;
    const closeOutside = (event) => {
      const clickedInsideDrawer = event.target.closest?.(".hs-notifications-panel");
      if (!notificationsRef.current?.contains(event.target) && !clickedInsideDrawer) {
        setNotificationsOpen(false);
      }
    };
    const closeOnEscape = (event) => {
      if (event.key === "Escape") setNotificationsOpen(false);
    };
    document.addEventListener("pointerdown", closeOutside);
    document.addEventListener("keydown", closeOnEscape);
    return () => {
      document.removeEventListener("pointerdown", closeOutside);
      document.removeEventListener("keydown", closeOnEscape);
    };
  }, [notificationsOpen]);

  useEffect(() => {
    if (!marketplaceMenuOpen) return;
    const closeOutside = (event) => {
      if (!marketplaceRef.current?.contains(event.target)) setMarketplaceMenuOpen(false);
    };
    const closeOnEscape = (event) => { if (event.key === "Escape") setMarketplaceMenuOpen(false); };
    document.addEventListener("pointerdown", closeOutside);
    document.addEventListener("keydown", closeOnEscape);
    return () => {
      document.removeEventListener("pointerdown", closeOutside);
      document.removeEventListener("keydown", closeOnEscape);
    };
  }, [marketplaceMenuOpen]);

  useEffect(() => {
    if (!moreOpen || !moreItemsRef.current) return;
    const el = moreItemsRef.current;
    el.scrollTop = 0;
    measureMore();
    const observer = window.ResizeObserver ? new ResizeObserver(measureMore) : null;
    observer?.observe(el);
    window.addEventListener("resize", measureMore);
    return () => { observer?.disconnect(); window.removeEventListener("resize", measureMore); };
  }, [activeMoreCat, moreOpen]);

  // Re-measure sidebar after first paint, on resize and when its size changes
  useEffect(() => {
    const el = railScrollRef.current;
    if (!el) return;
    const t = setTimeout(handleRailScroll, 60);
    window.addEventListener("resize", handleRailScroll);
    const observer = window.ResizeObserver
      ? new ResizeObserver(handleRailScroll)
      : null;
    observer?.observe(el);
    return () => {
      clearTimeout(t);
      window.removeEventListener("resize", handleRailScroll);
      observer?.disconnect();
    };
  }, []);

  const toggleTask = (taskId) => {
    setCheckedTasks((prev) => ({ ...prev, [taskId]: !prev[taskId] }));
  };

  const toggleAppConnect = (appKey) => {
    setConnectedApps((prev) => ({ ...prev, [appKey]: !prev[appKey] }));
  };

  const updateHomeScrollProgress = (event) => {
    const sheet = event.currentTarget;
    const scrollableHeight = sheet.scrollHeight - sheet.clientHeight;
    setHomeHasScrolled(sheet.scrollTop > 48);
    setHomeScrollProgress(
      scrollableHeight > 0
        ? Math.round((sheet.scrollTop / scrollableHeight) * 100)
        : 0
    );
  };

  const openAccountSettings = (item, classic = false) => {
    setClassicUser(classic);
    setPreferencesInitialItem(item);
    setProfileVisit(visit => visit + 1);
    setBreezeOpen(false);
    goTo("calendar preferences");
  };

  const goTo = (key) => {
    setActiveNav(key);
    setMoreOpen(false);
    setSearchFocused(false);
    setAccountOpen(false);
  };

  if (activeNav === "documentation") return <DeveloperDocsHome onBack={() => setActiveNav("development overview")} onChangelog={() => setActiveNav("developer changelog")} />;

  if (activeNav === "developer changelog") return <DeveloperChangelog onBack={() => setActiveNav("design manager")} />;

  return (
    <div className="hs-page" data-marketplace={activeNav === "marketplace" || activeNav === "agent hub" || viewingDownloads || undefined}>
      {/* Top Bar */}
      {creatingUser && <CreateUserDrawer
        onClose={() => setCreatingUser(false)}
        onClassic={() => { setCreatingUser(false); openAccountSettings("Users & Teams", true); }}
        onUpgrade={() => { setCreatingUser(false); goTo("starter"); }}
      />}
      <header className="hs-topbar">
        <div className="hs-topbar-left">
          <Link to="/" className="hs-brand-btn" title="Back to alchemizetechnologies Accounts">
            alchemizetechnologies
          </Link>

          <div className="hs-search-wrap">
            <div className={`hs-search-box ${searchFocused ? "is-focused" : ""}`}>
              <input
                ref={searchInputRef}
                type="search"
                placeholder="Find in alchemizetechnologies"
                value={searchQuery}
                onFocus={() => setSearchFocused(true)}
                onBlur={() => setTimeout(() => setSearchFocused(false), 160)}
                onChange={(e) => setSearchQuery(e.target.value)}
              />
              {!searchQuery && <kbd className="hs-kbd-hint">⌘K</kbd>}
              <svg viewBox="0 0 24 24" className="hs-search-lens" aria-hidden="true">
                <circle cx="11" cy="11" r="6.5" />
                <path d="m16 16 4.5 4.5" />
              </svg>
            </div>

            {searchFocused && searchQuery.trim() && (
              <div className="hs-search-dropdown">
                {searchResults.length > 0 ? (
                  searchResults.map((item, idx) => (
                    <button
                      key={`${item.label}-${idx}`}
                      type="button"
                      className="hs-search-hit"
                      onMouseDown={() => {
                        item.action();
                        setSearchQuery("");
                        setSearchFocused(false);
                      }}
                    >
                      <span className="hs-hit-badge">{item.type}</span>
                      <span>{item.label}</span>
                    </button>
                  ))
                ) : (
                  <div className="hs-search-empty">No matches for "{searchQuery}"</div>
                )}
              </div>
            )}
          </div>

          <button
            type="button"
            className="hs-top-action"
            onClick={() => setBreezeOpen(true)}
          >
            <span className="hs-sparkle">
              <NavIcon type="spark" />
            </span>
            <span>Breeze Assistant</span>
          </button>

          <button type="button" className="hs-top-action" onClick={() => setActiveNav("starter")}>
            <span className="hs-up-ring">↑</span>
            <span>Upgrade</span>
          </button>
        </div>

        <div className="hs-topbar-right">
          <QuickCreate onCreate={page => {
            setBreezeOpen(false);
            goTo({page, key: crypto.randomUUID()});
          }}>
            <NavIcon type="plus" />
          </QuickCreate>
          <CallingPanel onNavigate={goTo}><NavIcon type="phone" /></CallingPanel>
          <div className="hs-marketplace-wrap" ref={marketplaceRef}>
            <button
              type="button"
              className={marketplaceMenuOpen ? "hs-top-icon is-open" : "hs-top-icon"}
              title="Marketplace"
              aria-label="Marketplace"
              aria-haspopup="menu"
              aria-expanded={marketplaceMenuOpen}
              onClick={() => { setMarketplaceMenuOpen((open) => !open); setHelpCenterOpen(false); }}
            >
              <NavIcon type="store" />
            </button>
            {marketplaceMenuOpen && (
              <div className="hs-marketplace-menu" role="menu" aria-label="Marketplace menu">
                <button
                  type="button"
                  className="hs-marketplace-menu-title"
                  role="menuitem"
                  onClick={() => openMarketplace("Solutions Partners")}
                >Alchemize Marketplace</button>
                <button type="button" role="menuitem" onClick={() => { setMarketplaceMenuOpen(false); setPreferencesInitialItem("Connected Apps"); setActiveNav("calendar preferences"); }}>
                  Connected Apps
                </button>
                <button type="button" role="menuitem" onClick={() => { setMarketplaceMenuOpen(false); setPreferencesInitialItem("Marketplace Downloads"); setActiveNav("calendar preferences"); }}>
                  Marketplace Downloads
                </button>
                <button type="button" role="menuitem" onClick={() => { setMarketplaceMenuOpen(false); setActiveNav("customer agent"); }}>
                  Added Agents
                </button>
              </div>
            )}
          </div>
          <button
            type="button"
            className={helpCenterOpen ? "hs-top-icon is-open" : "hs-top-icon"}
            title="Help Center"
            aria-label="Help Center"
            aria-haspopup="dialog"
            aria-expanded={helpCenterOpen}
            onClick={() => { setHelpCenterOpen((open) => !open); setNotificationsOpen(false); setCreditsOpen(false); }}
          >
            <NavIcon type="help" />
          </button>
          <button
            type="button"
            className="hs-top-icon"
            title="Settings"
            aria-label="Settings"
            onClick={() => { setActiveNav("calendar preferences"); setBreezeOpen(true); }}
          >
            <NavIcon type="settings" />
          </button>
          <div className="hs-notifications-wrap" ref={notificationsRef}>
            <button
              type="button"
              className={notificationsOpen ? "hs-top-icon hs-has-dot is-open" : "hs-top-icon hs-has-dot"}
              title="Notifications"
              aria-label="Notifications"
              aria-haspopup="dialog"
              aria-expanded={notificationsOpen}
              onClick={() => setNotificationsOpen((open) => !open)}
            >
              <NavIcon type="bell" />
              <span className="hs-notif-dot" />
            </button>
          </div>

          <div className="hs-credits-wrap" ref={creditsRef}>
            <button
              type="button"
              className={creditsOpen ? "hs-top-icon hs-credits-trigger is-open" : "hs-top-icon hs-credits-trigger"}
              title="AI credits usage"
              aria-label="AI credits usage"
              aria-haspopup="dialog"
              aria-expanded={creditsOpen}
              onClick={() => {
                setCreditsOpen((open) => !open);
                setCreditsHelpOpen(false);
              }}
            >
              <NavIcon type="credits" />
            </button>
            {creditsOpen && (
              <section className="hs-credits-popover" role="dialog" aria-label="AI credits usage">
                <span className="hs-credits-notch" aria-hidden="true" />
                <button
                  type="button"
                  className="hs-credits-close"
                  aria-label="Close AI credits information"
                  onClick={() => { setCreditsOpen(false); setCreditsHelpOpen(false); }}
                >
                  ×
                </button>
                <div className="hs-credits-heading">
                  <span className="hs-credits-symbol"><NavIcon type="spark" /></span>
                  <h2>AI credits usage</h2>
                </div>
                <p>AI credits help power assistants and other AI features across your workspace.</p>
                {creditsHelpOpen && (
                  <div className="hs-credits-help">
                    Credits are used when AI features complete eligible tasks. Available usage depends on your workspace plan.
                  </div>
                )}
                <div className="hs-credits-actions">
                  <button
                    type="button"
                    className="hs-credits-upgrade"
                    onClick={() => { setCreditsOpen(false); setActiveNav("starter"); }}
                  >
                    <span aria-hidden="true">↑</span> Explore upgrade
                  </button>
                  <button
                    type="button"
                    className="hs-credits-learn"
                    aria-expanded={creditsHelpOpen}
                    onClick={() => setCreditsHelpOpen((open) => !open)}
                  >
                    {creditsHelpOpen ? "Hide details" : "How do credits work?"}
                  </button>
                </div>
              </section>
            )}
          </div>

          <span className="hs-top-sep" />

          {/* Account pill + profile dropdown */}
          <div className="hs-account-wrap" ref={accountRef}>
            <button
              type="button"
              className="hs-account-pill"
              title="Account"
              aria-haspopup="menu"
              aria-expanded={accountOpen}
              onClick={() => setAccountOpen((o) => !o)}
            >
              <span className="hs-account-avatar">
                <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                  <circle cx="12" cy="8" r="4" />
                  <path d="M4 21a8 8 0 0 1 16 0" />
                </svg>
              </span>
              <span className="hs-account-name">{companyName}</span>
              <svg className="hs-account-caret" width="16" height="16" viewBox="0 0 16 16" aria-hidden="true">
                <path d="M3.5 6 8 10.5 12.5 6" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
            </button>

            {accountOpen && (
              <div className="hs-account-menu" role="menu">
                <div className="hs-account-who">
                  <span className="hs-account-avatar-lg" aria-hidden="true">
                    <svg width="48" height="48" viewBox="0 0 48 48" fill="currentColor">
                      <circle cx="24" cy="22" r="7" />
                      <path d="M9 48a15 17 0 0 1 30 0" />
                    </svg>
                  </span>
                  <div>
                    <strong>{ownerName}</strong>
                    {ownerEmail && <span className="hs-account-mail">{ownerEmail}</span>}
                    <button type="button" className="hs-account-item is-link" role="menuitem"
                      onClick={() => openAccountSettings("General")}>
                      Profile &amp; Preferences
                    </button>
                  </div>
                </div>

                <div className="hs-account-section">
                  <Link to="/account" role="menuitem">Switch account</Link>
                  <small>Account</small>
                  <b>{companyName}</b>
                  <span>{accountNumber}</span>
                </div>

                <button type="button" className="hs-account-item account-row" role="menuitem" onClick={() => goTo("home")}>
                  Start Guide
                </button>
                <button type="button" className="hs-account-item account-row" role="menuitem" onClick={() => {
                  setAccountOpen(false);
                  setCreatingUser(true);
                }}>
                  <svg width="14" height="16" viewBox="0 0 14 16" fill="none" stroke="currentColor" aria-hidden="true">
                    <rect x="2" y="1" width="11" height="14" rx="1" />
                    <circle cx="7.5" cy="6" r="2" />
                    <path d="M4 12q3.5-6 7 0M0 4h3M0 12h3" />
                  </svg>
                  Create a user
                </button>

                <Link className="hs-account-item" role="menuitem" target="_blank" rel="noopener"
                  to={`/pricing/${accountNumber}/for-you?upgradeSource=nav-dropdown`}
                  onClick={() => setAccountOpen(false)}>
                  Pricing &amp; Features ↗
                </Link>
                <button type="button" className="hs-account-item" role="menuitem" onClick={() => openAccountSettings("Account & Billing")}>
                  Account &amp; Billing
                </button>

                <div className="hs-account-divider" />
                <button type="button" className="hs-account-item" role="menuitem" onClick={() => openAccountSettings("Product Updates")}>
                  Product Updates
                </button>
                <button type="button" className="hs-account-item" role="menuitem" onClick={() => { setAccountOpen(false); navigate(`/academy/${accountNumber}`); }}>
                  alchemizetechnologies Academy
                </button>
                <button type="button" className="hs-account-item" role="menuitem">
                  Training &amp; Services
                </button>

                <div className="hs-account-foot">
                  <button type="button" className="hs-account-item" role="menuitem" onClick={handleSignOut}>
                    Sign out
                  </button>
                  {signOutError && <p role="alert">{signOutError}</p>}
                  <button type="button" className="hs-account-item" role="menuitem">
                    Privacy policy
                  </button>
                </div>
              </div>
            )}
          </div>
        </div>
      </header>

      {notificationsOpen && (
        <aside className="hs-notifications-panel" role="dialog" aria-label="Notifications">
          <header className="hs-notifications-heading">
            <h2>Notifications</h2>
            <button type="button" aria-label="Close notifications" onClick={() => setNotificationsOpen(false)}>×</button>
          </header>
          <div className="hs-notifications-tabs" role="tablist" aria-label="Notification categories">
            {[
              ["Unread", "Unread (0)"],
              ["All", "All"],
              ["Trash", "Trash"],
            ].map(([tab, label]) => (
              <button
                key={tab}
                type="button"
                role="tab"
                aria-selected={notificationTab === tab}
                className={notificationTab === tab ? "is-active" : ""}
                onClick={() => setNotificationTab(tab)}
              >
                {label}
              </button>
            ))}
            <button
              type="button"
              className="hs-notifications-settings"
              aria-label="Notification settings"
              title="Notification settings"
              onClick={() => { setNotificationsOpen(false); setActiveNav("calendar preferences"); setBreezeOpen(true); }}
            >
              <NavIcon type="settings" />
            </button>
          </div>
          <div className="hs-notifications-content">
            {notificationTab === "Unread" && (
              <>
                <div className="hs-notifications-empty">You don’t have any unread notifications</div>
                <section className="hs-notifications-guide">
                  <h3>Get notified when a member of your team mentions you</h3>
                  <div className="hs-notification-previews">
                    {NOTIFICATION_PREVIEWS.filter((item) => !trashedNotificationIds.includes(item.id)).map((item) => (
                      <article className="hs-notification-preview" key={item.id}>
                        <p>{item.message}</p>
                        <div className="hs-notification-card-actions">
                          <button type="button" className="hs-notification-view" onClick={() => { setNotificationsOpen(false); setActiveNav(item.destination); }}>{item.label}</button>
                          <button type="button" aria-label="View all notifications" title="View all notifications" onClick={() => setNotificationTab("All")}>✉</button>
                          <button type="button" aria-label="Move to trash" title="Move to trash" onClick={() => setTrashedNotificationIds((ids) => [...new Set([...ids, item.id])])}>▤</button>
                          <button type="button" aria-label="Dismiss example" title="Dismiss example" onClick={() => setTrashedNotificationIds((ids) => [...new Set([...ids, item.id])])}>⊘</button>
                        </div>
                      </article>
                    ))}
                  </div>
                  <p className="hs-notifications-description">Here, you’ll get real-time notifications whenever someone @mentions you, assigns a contact to you, or there’s a new unassigned email.</p>
                  <button
                    type="button"
                    className="hs-invite-team"
                    onClick={() => { setNotificationsOpen(false); setBreezeOpen(true); setSetupPrompt("How do I invite a teammate to this workspace?"); }}
                  >
                    Invite your team
                  </button>
                </section>
              </>
            )}
            {notificationTab === "All" && (
              <NotificationEmptyState
                title="You don’t have any notifications"
                description="But as soon as something happens, you’ll find it right here."
              />
            )}
            {notificationTab === "Trash" && (
              trashedNotificationIds.length === 0 ? (
                <NotificationEmptyState
                  title="You don’t have any deleted notifications"
                  description="But as soon as you delete a notification, you’ll find it right here."
                />
              ) : (
                <div className="hs-notification-list">
                  {NOTIFICATION_PREVIEWS.filter((item) => trashedNotificationIds.includes(item.id)).map((item) => (
                    <article className="hs-notification-preview is-trashed" key={item.id}>
                      <p>{item.message}</p>
                      <div className="hs-notification-card-actions">
                        <span>Moved to trash</span>
                        <button type="button" onClick={() => setTrashedNotificationIds((ids) => ids.filter((id) => id !== item.id))}>Restore</button>
                      </div>
                    </article>
                  ))}
                </div>
              )
            )}
          </div>
        </aside>
      )}

      {helpCenterOpen && (
        <HelpCenterPanel
          context={activeNav === "calendar preferences" ? "User Preferences" : activeNav.charAt(0).toUpperCase() + activeNav.slice(1)}
          onClose={() => setHelpCenterOpen(false)}
          onChat={() => {
            setHelpCenterOpen(false);
            setBreezeOpen(true);
            setSetupPrompt("I need help with " + (activeNav === "calendar preferences" ? "my user preferences" : activeNav) + ".");
          }}
        />
      )}

      {/* Main Layout */}
      <div className="hs-shell">
        {/* Left Sidebar */}
        <aside className={`hs-rail ${sidebarCompact ? "is-compact" : ""}`}>
          <div className="hs-rail-viewport">
            <button
              type="button"
              className={`hs-scroll-arrow-btn is-up ${scrollState.canScrollUp ? "is-visible" : ""}`}
              onClick={() => scrollRailTo("up")}
              onMouseEnter={() => startRailAutoScroll("up")}
              onMouseLeave={stopRailAutoScroll}
              aria-label="Scroll sidebar up"
              title="Scroll up"
            >
              ⌃
            </button>

            <div
              ref={railScrollRef}
              className="hs-rail-scroll-area"
              onScroll={handleRailScroll}
            >
              {RAIL_ITEMS.map((item, idx) => {
                if (item.kind === "divider") {
                  return <div key={`d-${idx}`} className="hs-rail-divider" />;
                }
                if (item.kind === "group") {
                  return (
                    <div key={`g-${item.label}`} className="hs-rail-group">
                      <span className="hs-chev">⌄</span>
                      <span>{item.label}</span>
                    </div>
                  );
                }
                return (
                  <button
                    key={item.key}
                    type="button"
                    className={`hs-rail-link ${activeNav === item.key ? "is-selected" : ""}`}
                    aria-current={activeNav === item.key ? "page" : undefined}
                    onClick={() => goTo(item.key)}
                  >
                    <span className="hs-ico-box">
                      <NavIcon type={item.icon} />
                    </span>
                    <span>{item.label}</span>
                    {item.badge && <span className="hs-rail-up-badge">↑</span>}
                  </button>
                );
              })}

              <button
                type="button"
                className={`hs-rail-link hs-more-trigger ${moreOpen ? "is-open" : ""}`}
                ref={moreRef}
                aria-expanded={moreOpen}
                style={moreOpen || MORE_MENU_CATEGORIES.some(c => c.direct === activeNav || (c.id === "development" && !!DEVELOPMENT_PAGES[activeNav]) || c.items.some(item => (item.key || navKey(item.label)) === activeNav && !RAIL_ITEMS.some(rail => rail.key === activeNav))) ? { outline: "1px solid #ff5c00", outlineOffset: "-1px" } : undefined}
                onClick={() => {
                  if (!moreOpen) {
                    const category = MORE_MENU_CATEGORIES.find((c) =>
                      c.direct === activeNav || (c.id === "development" && !!DEVELOPMENT_PAGES[activeNav]) || c.items.some((item) => (item.key || navKey(item.label)) === activeNav)
                    );
                    setActiveMoreCat(category?.id || "crm");
                  }
                  setMoreOpen((o) => !o);
                }}
              >
                <span className="hs-ico-box">
                  <span className="hs-dots">•••</span>
                </span>
                <span>More</span>
                <span className="hs-right-chev">›</span>
              </button>

              <div className="hs-starter-box">
                <button type="button" className="hs-starter-btn" onClick={() => setActiveNav("starter")}>
                  Upgrade to Starter
                </button>
              </div>

              <div className="hs-rail-tools">
                <button type="button" title="Edit navigation">✎</button>
                <button
                  type="button"
                  title="Toggle sidebar width"
                  onClick={() => setSidebarCompact((c) => !c)}
                >
                  ◫
                </button>
              </div>
            </div>

            <button
              type="button"
              className={`hs-scroll-arrow-btn is-down ${scrollState.canScrollDown ? "is-visible" : ""}`}
              onClick={() => scrollRailTo("down")}
              onMouseEnter={() => startRailAutoScroll("down")}
              onMouseLeave={stopRailAutoScroll}
              aria-label="Scroll sidebar down"
              title="Scroll down"
            >
              ⌄
            </button>
          </div>

          <div
            className={`hs-setup-dock ${activeNav === "home" && homeHasScrolled ? "is-hidden" : ""}`}
            aria-hidden={activeNav === "home" && homeHasScrolled}
          >
            <div className="hs-setup-box">
              <div className="hs-setup-mini-head">
                <span className="hs-setup-pill">{overallSetupPct}% Ready</span>
              </div>
              <p>Complete your setup and reach your goals faster.</p>
              <button
                type="button"
                className="hs-setup-go-btn"
                onClick={() => setBreezeOpen(true)}
              >
                <span className="hs-go-icon">◎</span>
                <span>Continue</span>
              </button>
            </div>
          </div>
        </aside>

        {/* Flyout Menu for "More" */}
        {moreOpen && (
          <div
            ref={flyoutRef}
            className={`hs-flyout hs-more-v2 ${sidebarCompact ? "is-compact" : ""} ${activeMoreCategory.direct ? "is-single" : ""}`}
            
            aria-label="More navigation"
          >
            <div className="hs-flyout-cats">
              {MORE_MENU_CATEGORIES.map((cat) => (
                <button
                  key={cat.id}
                  type="button"
                  className={`hs-flyout-cat ${activeMoreCat === cat.id ? "is-active" : ""} ${cat.direct === activeNav || (cat.id === "development" && !!DEVELOPMENT_PAGES[activeNav]) || cat.items.some(item => (item.key || navKey(item.label)) === activeNav) ? "is-current-category" : ""}`}
                  
                  onMouseEnter={() => setActiveMoreCat(cat.id)}
                  onFocus={() => setActiveMoreCat(cat.id)}
                  onClick={() => cat.direct ? goTo(cat.direct) : setActiveMoreCat(cat.id)}
                >
                  <span>{cat.label}</span>
                  <span style={{display:"inline-flex",alignItems:"center",justifyContent:"center",width:16,flexShrink:0,color:"#fff"}}>{cat.direct ? null : <svg width="14" height="14" viewBox="0 0 16 16" fill="none" aria-hidden="true"><path d="M6 3.5 10.5 8 6 12.5" stroke="currentColor" strokeWidth="1.3" strokeLinecap="round" strokeLinejoin="round" /></svg>}</span>
                </button>
              ))}
            </div>
            <div className="hs-flyout-right" style={activeMoreCategory.direct ? { display: "none" } : undefined}>
              {moreScroll.up && <button type="button" className="hs-flyout-scroll hs-flyout-scroll-up" aria-label="Scroll menu up" onClick={() => moreItemsRef.current?.scrollBy({ top: -200, behavior: "smooth" })}>⌃</button>}
              <div
                ref={moreItemsRef}
                className="hs-flyout-items"
                onScroll={measureMore}
              >
                {activeMoreCategory.items.map((item) => (
                  <button
                    key={item.label}
                    type="button"
                    className={`hs-flyout-item ${item.divider ? "has-divider" : ""} ${
                      activeNav === (item.key || navKey(item.label)) ? "is-selected" : ""
                    }`}
                    aria-current={activeNav === (item.key || navKey(item.label)) ? "page" : undefined}
                    onClick={() => {
                      goTo((item.key || navKey(item.label)));
                    }}
                  >
                    <span>{item.label}</span>
                    <span className="hs-flyout-meta" style={{display:"inline-flex",alignItems:"center",justifyContent:"flex-end",flexShrink:0,gap:6,marginLeft:"auto",color:"#fff"}}>
                      {item.pinned && (
                        <span className="hs-pin-mark">
                          <MorePin />
                        </span>
                      )}
                      {item.new && <span style={{background:"#00833e",color:"white",borderRadius:12,padding:"2px 8px",fontSize:11,fontWeight:700}}>New</span>}
                      {(item.beta || item.label === "AEO") && <span className="hs-flyout-beta">Beta</span>}
                      {item.locked && (
                        <span title="Upgrade required" aria-label="Upgrade required" style={{display:"inline-flex",alignItems:"center",justifyContent:"center",width:16,height:16,flexShrink:0,color:"#fff"}}><svg width="15" height="15" viewBox="0 0 16 16" fill="none" aria-hidden="true"><circle cx="8" cy="8" r="6.5" stroke="currentColor" strokeWidth="1"/><path d="M8 11.5V4.5M5.5 7 8 4.5 10.5 7" stroke="currentColor" strokeWidth="1" strokeLinecap="round" strokeLinejoin="round"/></svg></span>
                      )}
                    </span>
                  </button>
                ))}
              </div>
              {moreScroll.down && <button type="button" className="hs-flyout-scroll" aria-label="Scroll menu down" onClick={() => moreItemsRef.current?.scrollBy({ top: 200, behavior: "smooth" })}>⌄</button>}
            </div>
          </div>
        )}

        {/* Main Light Sheet */}
        <main
          className={`hs-sheet ${activeNav === "events" ? "hs-events-sheet" : ""} ${activeNav === "inbox" ? "hs-inbox-sheet" : ""} ${activeNav === "home" ? "hs-start-guide-sheet" : ""} ${
            ["agent hub", "calendar", "meetings scheduler", "marketplace", "podcasts", "case studies", "embeds", "remix", "videos", "web traffic analytics", "lead scoring", "social", "campaigns", "pages", "landing pages", "blog", "memberships", "developer projects", "design manager", "workflows", "starter", "segments", "message templates", "snippets", "playbooks", "ads", "seo", "documents", "sequences", "forecast", "sales analytics", "contracts", "invoices", "payments", "subscriptions", "payment links", "revenue agent", "quotes", "billing portal", "chatflows", "help desk", "data integration", "data agent", "customer success", "customer agent", "knowledge base", "customer portal", "feedback surveys", "service analytics"].includes(activeNav)
              ? "hs-campaign-sheet"
              : ""
          }`}
          key={creating ? navigation.key : activeNav}
          ref={activeNav === "home" ? homeSheetRef : undefined}
          onScroll={activeNav === "home" ? updateHomeScrollProgress : undefined}
          style={(                    ["agent hub", "calendar", "meetings scheduler", "calendar preferences", "marketplace", "podcasts", "case studies", "embeds", "remix", "videos", "seo", "social", "lead scoring", "web traffic analytics", "memberships", "developer projects", "design manager", "sales workspace", "prospecting agent", "documents", "sequences", "forecast", "sales analytics", "contracts", "invoices", "payments", "subscriptions", "payment links", "revenue agent", "quotes", "billing portal", "chatflows", "help desk", "data integration", "data agent", "customer success", "customer agent", "knowledge base", "customer portal", "feedback surveys", "service analytics"].includes(activeNav)) ? { padding: 0, margin: 0, minWidth: 0, minHeight: 0, overflow: "hidden", display: "flex", flexDirection: "column" } : activeNav === "brand" ? { padding: 0, margin: 0, minWidth: 0, minHeight: 0, display: "flex", flexDirection: "column", overflow: "hidden" } : activeNav === "buyer intent" ? { padding: "16px", margin: 0, minWidth: 0, minHeight: 0, display: "flex", flexDirection: "column", overflow: "hidden", background: "#efefef" } : activeNav === "forms" ? { padding: 0, margin: 0, borderRadius: "16px 0 0 0", background: "#fff", minWidth: 0, minHeight: 0, overflowX: "hidden", overflowY: "auto" } : undefined}
        >
          {activeNav === "academy" ? (
            <AlchemizeAcademy />
          ) : activeNav === "agent hub" ? (
            <AgentHub onBuyNow={() => goTo("starter")} />
          ) : activeNav === "marketplace" ? (
            <MarketplaceHome key={marketplaceTab} initialTab={marketplaceTab}
              onBreeze={() => setBreezeOpen(true)}
              onPreferences={(item) => { setPreferencesInitialItem(item); setBreezeOpen(false); setActiveNav("calendar preferences"); }}
              onNavigate={goTo}
            />
          ) : activeNav === "contacts" ? (
            <AccountContact initialCreate={creating} onBack={() => setActiveNav("home")} />
          ) : activeNav === "calendar preferences" ? (
            <CalendarPreferences classicUser={classicUser} key={profileVisit} ownerName={ownerName === "Account owner" ? "" : ownerName}
              onOpenMarketplaceApps={openMarketplaceApps}
              downloadCategory={downloadTab === "modules" ? "Modules" : "Themes"}
              onDownloadCategory={name => navigate("/marketplace-settings/" + accountNumber + "/downloads/" + name.toLowerCase(), {replace:true})}
              onSettingChange={item => { setClassicUser(false); setPreferencesInitialItem(item); }}
              onReports={() => {setPreferencesInitialItem("General"); setActiveNav("dashboards");}} initialItem={preferencesInitialItem} onBack={() => { setPreferencesInitialItem("General"); setActiveNav("home"); }} />
          ) : activeNav === "companies" ? (
            <Companies initialCreate={creating} />
          ) : activeNav === "orders" ? (
            <Orders />
          ) : activeNav === "products" ? (
            <Products onSetupPayments={() => setActiveNav("revenue hub")} />
          ) : activeNav === "tickets" ? (
            <Tickets initialCreate={creating} onSetupPayments={() => setActiveNav("revenue hub")} />
          ) : activeNav === "deals" ? (
            <Deals initialCreate={creating} />
          ) : activeNav === "tasks" ? (
            <Tasks initialCreate={creating} accountNumber={accountNumber} />
          ) : activeNav === "aeo" ? (
            <AEO />
          ) : activeNav === "emails" ? (
            <MarketingEmails />
          ) : activeNav === "calls" ? (
            <Calls />
          ) : activeNav === "message templates" ? (
            <MessageTemplates />
          ) : activeNav === "snippets" ? (
            <Snippets />
          ) : activeNav === "events" ? (
            <MarketingEvents />
          ) : activeNav === "ads" ? (
            <Ads onNavigate={setActiveNav} />
          ) : activeNav === "seo" ? (
            <SEO onNavigate={setActiveNav} />
          ) : activeNav === "playbooks" ? (
            <Playbooks />
          ) : activeNav === "meetings scheduler" ? (
            <MeetingsScheduler onOpenMarketplaceApps={openMarketplaceApps} />
          ) : activeNav === "activity feed" ? (
            <ActivityFeed />
          ) : activeNav === "meetings" ? (
            <Meetings />
          ) : activeNav === "sales workspace" ? (
            <SalesWorkspace />
          ) : activeNav === "prospecting agent" ? (
            <ProspectingAgent />
          ) : activeNav === "documents" ? (
            <Documents />
          ) : activeNav === "sequences" ? (
            <Sequences />
          ) : activeNav === "forecast" ? (
            <Forecasting />
          ) : activeNav === "sales analytics" ? (
            <SalesAnalytics />
          ) : activeNav === "contracts" ? (
            <Contracts />
          ) : activeNav === "invoices" ? (
            <Invoices />
          ) : activeNav === "payments" ? (
            <Payments />
          ) : activeNav === "subscriptions" ? (
            <Subscriptions onNavigate={setActiveNav} />
          ) : activeNav === "payment links" ? (
            <PaymentLinks />
          ) : activeNav === "revenue agent" ? (
            <RevenueAgent onAgentHub={() => goTo("agent hub")} />
          ) : activeNav === "quotes" ? (
            <Quotes />
          ) : activeNav === "billing portal" ? (
            <BillingPortal />
          ) : activeNav === "chatflows" ? (
            <Chatflows />
          ) : activeNav === "help desk" ? (
            <HelpDesk />
          ) : activeNav === "data integration" ? (
            <DataIntegration onNavigate={goTo} />
          ) : activeNav === "data agent" ? (
            <DataAgent onNavigate={(key) => goTo(key.replace(/-/g, " "))} />
          ) : activeNav === "customer success" ? (
            <CustomerSuccess />
          ) : activeNav === "customer agent" ? (
            <CustomerAgent />
          ) : activeNav === "knowledge base" ? (
            <KnowledgeBase />
          ) : activeNav === "customer portal" ? (
            <CustomerPortal />
          ) : activeNav === "feedback surveys" ? (
            <CustomerFeedback />
          ) : activeNav === "service analytics" ? (
            <ServiceReports />
          ) : activeNav === "inbox" ? (
            <Inbox />
          ) : activeNav === "segments" ? (
            <Segments />
          ) : activeNav === "brand" ? (
            <BrandIdentity />
          ) : activeNav === "buyer intent" ? (
            <BuyerIntent />
          ) : activeNav === "forms" ? (
            <Forms ownerName={ownerName} />
          ) : activeNav === "web traffic analytics" ? (
            <WebTrafficAnalytics />
          ) : activeNav === "lead scoring" ? (
            <LeadScoring />
          ) : activeNav === "calendar" ? (
            <Calendar onNavigate={setActiveNav} onOpenMarketplaceApps={openMarketplaceApps} />
          ) : activeNav === "podcasts" ? (
            <Podcasts />
          ) : activeNav === "case studies" ? (
            <CaseStudies />
          ) : activeNav === "embeds" ? (
            <ContentEmbed />
          ) : activeNav === "remix" ? (
            <ContentRemix />
          ) : activeNav === "videos" ? (
            <Videos />
          ) : activeNav === "social" ? (
            <SocialMedia />
          ) : activeNav === "campaigns" ? (
            <Campaigns />
          ) : activeNav === "landing pages" ? (
            <LandingPages onSetupPayments={() => setActiveNav("revenue hub")} />
          ) : activeNav === "pages" ? (
            <WebsitePages />
          ) : activeNav === "design manager" ? (
            <DesignManager onNavigate={setActiveNav} />
          ) : (activeNav === "developer projects" || activeNav === "development" || DEVELOPMENT_PAGES[activeNav]) ? (
            <Development key={activeNav} initialPage={DEVELOPMENT_PAGES[activeNav] || (activeNav === "developer projects" ? "Projects" : "Overview")} onNavigate={(page) => goTo(navKey(page))} />
          ) : activeNav === "memberships" ? (
            <Memberships />
          ) : activeNav === "blog" ? (
            <Blog onNavigate={setActiveNav} />
          ) : activeNav === "revenue hub" ? (
            <Revenue onNavigate={setActiveNav} />
          ) : activeNav === "pricing" ? (
            <StarterUpgrade onPayments={() => goTo("payments")} key={String(pricingRoute)} page={pricingRoute === true ? "for-you" : pricingRoute} smartCrm={pricingRoute === "smart-crm"} companyName={companyName} ownerName={ownerName} />
          ) : activeNav === "starter" ? (
            <StarterUpgrade />
          ) : activeNav === "workflows" ? (
            <Workflows />
          ) : activeNav === "dashboards" ? (
            <ReportsDashboard />
          ) : activeNav === "home" ? (
            <>
              <div className="sg-workspace-heading">
                <div>
                  <span className="sg-eyebrow">WORKSPACE / GET STARTED</span>
                  <h1>Welcome to your workspace</h1>
                  <p>Set up your tools and get {companyName} ready for growth.</p>
                </div>
                <span className="sg-plan-label">
                  <span aria-hidden="true" /> Setup guide
                </span>
              </div>

              <div className="hs-sheet-grid">
                {/* Start Guides Sidebar Card */}
                <section className="hs-panel hs-guides-panel">
                  <h2>Start Guides</h2>
                  <p className="sg-guide-caption">Choose a guide to set up your workspace.</p>

                  <div className="hs-guides-nav">
                    {START_GUIDES.map((guide) => {
                      const isDone = guide.tasks.every((t) => checkedTasks[t.id]);
                      return (
                        <button
                          key={guide.id}
                          type="button"
                          className={`hs-guide-item ${activeGuideId === guide.id ? "is-active" : ""}`}
                          aria-pressed={activeGuideId === guide.id}
                          onClick={() => setActiveGuideId(guide.id)}
                        >
                          <span className="sg-guide-name">
                            <NavIcon type={GUIDE_ICONS[guide.id]} />
                            {guide.label}
                          </span>
                          {isDone && <span className="hs-guide-done-dot">✓</span>}
                        </button>
                      );
                    })}
                  </div>

                  <hr className="hs-panel-hr" />

                  <div className="hs-panel-actions">
                    <button type="button" className="hs-panel-link" onClick={() => setActiveNav("starter")}>
                      <NavIcon type="dashboards" />
                      <span>View your plan</span>
                    </button>
                    <button type="button" className="hs-panel-link">
                      <NavIcon type="users" />
                      <span>Invite your team</span>
                      <span className="hs-info-circle">i</span>
                    </button>
                  </div>

                  <div className="hs-connect-block">
                    <h3>Ready to connect:</h3>
                    <p className="sg-guide-caption">Integration selection preview</p>
                    <div className="hs-connect-row">
                      <button
                        type="button"
                        className={`hs-connect-btn ${connectedApps.gmail ? "is-connected" : ""}`}
                        title={connectedApps.gmail ? "Gmail selected (demo)" : "Select Gmail (demo)"}
                        onClick={() => toggleAppConnect("gmail")}
                      >
                        <svg viewBox="0 0 24 24" className="hs-brand-mini">
                          <path fill="#EA4335" d="M4 7.5 12 13l8-5.5V18a1 1 0 0 1-1 1h-2.5v-7.2L12 15l-4.5-3.2V19H5a1 1 0 0 1-1-1V7.5Z" />
                          <path fill="#C5221F" d="M4 7.5A1.5 1.5 0 0 1 6.4 6.3L12 10.2l5.6-3.9A1.5 1.5 0 0 1 20 7.5L12 13 4 7.5Z" />
                        </svg>
                        {connectedApps.gmail && <span className="hs-conn-badge">✓</span>}
                      </button>
                      <button
                        type="button"
                        className={`hs-connect-btn ${connectedApps.calendar ? "is-connected" : ""}`}
                        title={connectedApps.calendar ? "Calendar selected (demo)" : "Select Calendar (demo)"}
                        onClick={() => toggleAppConnect("calendar")}
                      >
                        <svg viewBox="0 0 24 24" className="hs-brand-mini">
                          <rect x="4" y="5" width="16" height="15" rx="2.5" fill="#E8F0FE" stroke="#1A73E8" strokeWidth="1.6" />
                          <path d="M4 9.5h16M8.5 3.5v3M15.5 3.5v3" stroke="#1A73E8" strokeWidth="1.6" strokeLinecap="round" />
                          <text x="12" y="16.8" textAnchor="middle" fill="#1A73E8" fontSize="7.5" fontWeight="800">31</text>
                        </svg>
                        {connectedApps.calendar && <span className="hs-conn-badge">✓</span>}
                      </button>
                      <button
                        type="button"
                        className={`hs-connect-btn ${connectedApps.outlook ? "is-connected" : ""}`}
                        title={connectedApps.outlook ? "Outlook selected (demo)" : "Select Outlook (demo)"}
                        onClick={() => toggleAppConnect("outlook")}
                      >
                        <svg viewBox="0 0 24 24" className="hs-brand-mini">
                          <rect x="4" y="5" width="16" height="14" rx="2.5" fill="#E6F2FB" stroke="#0078D4" strokeWidth="1.6" />
                          <circle cx="12" cy="12" r="3.4" fill="none" stroke="#0078D4" strokeWidth="1.8" />
                        </svg>
                        {connectedApps.outlook && <span className="hs-conn-badge">✓</span>}
                      </button>
                      <button type="button" className="hs-connect-btn" title="More integrations">
                        <NavIcon type="plus" />
                      </button>
                    </div>
                  </div>
                </section>

                {/* Right Stack */}
                <div className="hs-stack">
                  {/* Progress Card */}
                  <section className="hs-panel hs-progress-panel">
                    <div className="hs-progress-head">
                      <NavIcon type="heart" />
                      <h3>{activeGuide.title}</h3>
                      {currentGuideProgress === 100 && (
                        <span className="hs-complete-pill">All tasks done!</span>
                      )}
                    </div>
                    <div className="sg-progress-caption">
                      <span>Setup progress</span>
                      <span>
                        {activeGuide.tasks.filter((t) => checkedTasks[t.id]).length} of{" "}
                        {activeGuide.tasks.length} checklist tasks completed
                      </span>
                    </div>
                    <div
                      className="hs-progress-meter"
                      role="progressbar"
                      aria-label={activeGuide.title}
                      aria-valuemin={0}
                      aria-valuemax={100}
                      aria-valuenow={currentGuideProgress}
                    >
                      <div className="hs-meter-track">
                        <div className="hs-meter-fill" style={{ width: `${currentGuideProgress}%` }} />
                      </div>
                      <span className="hs-meter-label">{currentGuideProgress}%</span>
                    </div>
                  </section>

                  {/* AI Setup Card */}
                  <section className="hs-panel hs-assistant-panel">
                    <div className="hs-assistant-art" aria-hidden="true">
                      <div className="hs-art-badge b1">
                        <NavIcon type="contacts" />
                      </div>
                      <div className="hs-art-badge b2">✓</div>
                      <div className="hs-art-badge b3">
                        <NavIcon type="deals" />
                      </div>
                      <div className="hs-art-badge b4">
                        <NavIcon type="workflows" />
                      </div>
                    </div>
                    <div className="hs-assistant-body">
                      <span className="sg-assistant-kicker">✦ GUIDED SETUP</span>
                      <h3>Pick up where you left off</h3>
                      <p>Your setup assistant will help you finish setting up {companyName}.</p>
                      <button
                        type="button"
                        className="hs-gradient-cta"
                        onClick={() => setBreezeOpen(true)}
                      >
                        <NavIcon type="spark" />
                        <span>Continue setup</span>
                      </button>
                    </div>
                  </section>

                  {/* Recommended Card */}
                  <section className="hs-panel hs-rec-panel">
                    <div className="hs-rec-top">
                      <span className="hs-bolt-badge">
                        <NavIcon type="bolt" />
                      </span>
                      <div>
                        <h3>Recommended: All you need to get started</h3>
                        <p className="sg-rec-caption">Complete these steps at your own pace.</p>
                      </div>
                    </div>

                    {activeGuide.tasks.map((task) => {
                      const done = Boolean(checkedTasks[task.id]);
                      const pct = done ? 100 : task.progress;

                      return (
                        <div
                          key={task.id}
                          className={`hs-step-row ${done ? "is-done" : ""}`}
                          role="checkbox"
                          aria-checked={done}
                          tabIndex={0}
                          onKeyDown={(e) => {
                            if (e.key === " " || e.key === "Enter") {
                              e.preventDefault();
                              toggleTask(task.id);
                            }
                          }}
                          onClick={() => toggleTask(task.id)}
                        >
                          <div className="hs-step-main">
                            <span className={`hs-step-check ${done ? "is-checked" : ""}`}>
                              {done ? "✓" : ""}
                            </span>
                            <div>
                              <h4>{task.title}</h4>
                              <p>{task.desc}</p>
                            </div>
                          </div>

                          <div className="hs-step-meta">
                            <div className="hs-step-bar-wrap">
                              <div className="hs-step-bar">
                                <div className="hs-step-bar-fill" style={{ width: `${pct}%` }} />
                              </div>
                              <span>{pct}%</span>
                            </div>
                            <small>{done ? "Completed" : task.time}</small>
                          </div>
                        </div>
                      );
                    })}
                  </section>
                </div>
              </div>
              {homeScrollProgress >= 8 && (
                <button
                  type="button"
                  className="hs-home-scroll-top"
                  aria-label="Scroll to top"
                  onClick={() => homeSheetRef.current?.scrollTo({ top: 0, behavior: "smooth" })}
                >
                  <span aria-hidden="true">↑</span>
                  <span>Back to top</span>
                </button>
              )}
            </>
          ) : (
            <UnavailablePage page={activeNav} onBack={() => setActiveNav("home")} />
          )}
        </main>

        {/* Breeze AI Setup Slide-Over Drawer */}
        {breezeOpen && (
          <aside className={activeNav === "calendar preferences" ? "hs-breeze-drawer is-preferences" : activeNav === "marketplace" ? "hs-breeze-drawer is-marketplace" : "hs-breeze-drawer"} aria-label="Breeze AI Assistant">
            <div className="hs-breeze-head">
              <div>
                <span className="hs-sparkle">
                  <NavIcon type="spark" />
                </span>
                <strong>Breeze Setup Assistant</strong>
              </div>
              <button
                type="button"
                className="hs-breeze-close"
                aria-label="Close assistant"
                onClick={() => setBreezeOpen(false)}
              >
                ✕
              </button>
            </div>
            <div className="hs-breeze-body">
              <div className="sg-assistant-intro">
                <span className="sg-assistant-symbol">✦</span>
                <h3>Let’s get your workspace ready</h3>
                <p>Follow your recommended checklist, one step at a time.</p>
              </div>
              <div className="hs-breeze-card">
                <small>ACTIVE FOCUS • {activeGuide.label.toUpperCase()}</small>
                <h4>{activeGuide.title}</h4>
                <p>{activeGuide.aiTip}</p>
              </div>
              <div className="hs-breeze-actions">
                {activeGuide.tasks.map((task) => {
                  const done = Boolean(checkedTasks[task.id]);
                  return (
                    <button
                      key={task.id}
                      type="button"
                      className={`hs-breeze-task-btn ${done ? "is-done" : ""}`}
                      onClick={() => toggleTask(task.id)}
                    >
                      <span>{done ? "✓ Completed:" : "→ Complete:"}</span>
                      <strong>{task.title}</strong>
                    </button>
                  );
                })}
              </div>
              <div className="hs-setup-messages" aria-live="polite">
                {setupMessages.map((m, i) => (
                  <div key={i}>
                    <strong>{m.role}</strong>
                    <p>{m.text}</p>
                  </div>
                ))}
              </div>
            </div>
            <form className="hs-setup-chat" onSubmit={sendSetupPrompt}>
              <label htmlFor="hs-setup-prompt">Ask your setup assistant</label>
              <textarea
                id="hs-setup-prompt"
                value={setupPrompt}
                onChange={(e) => setSetupPrompt(e.target.value)}
                placeholder="What would you like to set up?"
              />
              <button className="hs-gradient-cta" disabled={!setupPrompt.trim()}>
                Send →
              </button>
              <small>Local setup guide demo · no AI service connected</small>
            </form>
          </aside>
        )}
      </div>
    </div>
  );
}
