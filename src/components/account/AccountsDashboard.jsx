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
import DeveloperProjects from "../developer/DeveloperProjects";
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
import AccountBilling from "../developer/AccountBilling";
import AccountDefaults from "../developer/AccountDefaults";
import AuditLog from "../developer/AuditLog";
import ConnectedApps from "../developer/ConnectedApps";
import DataModel from "../developer/DataModel";
import DeveloperAppsMenu from "../developer/DeveloperAppsMenu";
import DeveloperCMS from "../developer/DeveloperCMS";
import CreateApp from "../developer/CreateApp";
import DeveloperCommunity from "../developer/DeveloperCommunity";
import DeveloperMarketplace from "../developer/DevelopermarketPlace";
import DeveloperPlatformBasics from "../developer/DeveloperPlatformBasics";
import DeveloperPortal from "../developer/DeveloperPortal";
import DeveloperTooling from "../developer/DeveloperTooling";
import EventManagement from "../developer/EventManagement";
import GettingStartedThemes from "../developer/GettingStartedThemes";
import NotificationPreferences from "../developer/NotificationPreferences";
import ProductUpdates from "../developer/ProductUpdates";
import Quickstart from "../developer/Quickstart";
import UsersTeams from "../developer/UsersTeams";
import CustomerSuccess from "../developer/CustomerSuccess";
import CustomerAgent from "../developer/CustomerAgent";
import KnowledgeBase from "../developer/KnowledgeBase";
import CustomerPortal from "../developer/CustomerPortal";
import CustomerFeedback from "../developer/CustomerFeedback";
import ServiceReports from "../developer/ServiceReports";
import AIContext from "../developer/AIContext";
import DataEnrichment from "../developer/DataEnrichment";
import DataQuality from "../developer/DataQuality";
import DataStudio from "../developer/DataStudio";
import Tickets from "../crm/Tickets";
import Products from "../crm/Products";
import Orders from "../crm/Orders";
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
        desc: "Import your contacts, invite teammates, and understand HubSpot properties",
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
      { label: "Data Quality", divider: true }, { label: "Data Studio" },
    ],
  },
  {
    id: "agents", label: "Agents", items: [
      { label: "Context" }, { label: "Agent Marketplace" }, { label: "Agent Hub", locked: true, divider: true },
    ],
  },
  { id: "automation", label: "Automation", items: [{ label: "Workflows", locked: true }] },
  { id: "reporting", label: "Reporting", items: [{ label: "Dashboards", pinned: true }, { label: "Reports" }] },
  {
    id: "development", label: "Development", items: [
      { label: "Developer Projects" },
      { label: "Developer Portal", divider: true },
      { label: "Documentation" },
      { label: "Developer Changelog" },
      { label: "Developer Community" },
      { label: "Platform Basics" },
      { label: "Quickstart" },
      { label: "Getting Started Themes" },
      { label: "Create App" },
      { label: "Developer CMS" },
      { label: "Developer Tooling" },
      { label: "Developer Apps Menu" },
      { label: "Developer Marketplace" },
      { label: "Connected Apps", divider: true },
      { label: "Connected Marketplace" },
      { label: "Account Billing" },
      { label: "Account Defaults" },
      { label: "Audit Log" },
      { label: "Notification Preferences" },
      { label: "Product Updates" },
      { label: "Users & Teams" },
    ],
  },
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
    category.items.map((item) => [navKey(item.label), item.label])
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

export default function WorkspaceDashboard() {
  const { accountNumber } = useParams();
  const navigate = useNavigate();
  const [activeGuideId, setActiveGuideId] = useState("service");
  const [activeNav, setActiveNav] = useState("home");
  const [moreOpen, setMoreOpen] = useState(false);
  const [activeMoreCat, setActiveMoreCat] = useState("crm");
  const [sidebarCompact, setSidebarCompact] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");
  const [searchFocused, setSearchFocused] = useState(false);
  const [checkedTasks, setCheckedTasks] = useState({});
  const [connectedApps, setConnectedApps] = useState({});
  const [breezeOpen, setBreezeOpen] = useState(false);
  const [accountOpen, setAccountOpen] = useState(false);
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
            action: () => setActiveNav(navKey(item.label)),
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

  const goTo = (key) => {
    setActiveNav(key);
    setMoreOpen(false);
    setSearchFocused(false);
    setAccountOpen(false);
  };

  const developerPageViews = {
    "developer portal": <DeveloperPortal initialPage="docs" onBack={() => setActiveNav("home")} />,
    "developer community": <DeveloperCommunity onBack={() => setActiveNav("home")} />,
    "platform basics": <DeveloperPlatformBasics onBack={() => setActiveNav("home")} />,
    quickstart: <Quickstart onBack={() => setActiveNav("home")} />,
    "getting started themes": <GettingStartedThemes onBack={() => setActiveNav("home")} />,
    "create app": <CreateApp onBack={() => setActiveNav("home")} />,
    "developer apps menu": <DeveloperAppsMenu onClose={() => setActiveNav("home")} />,
    "developer cms": <DeveloperCMS onClose={() => setActiveNav("home")} />,
    "developer marketplace": <DeveloperMarketplace onClose={() => setActiveNav("home")} />,
    "developer tooling": <DeveloperTooling onClose={() => setActiveNav("home")} />,
    "connected apps": <ConnectedApps onBack={() => setActiveNav("home")} />,
    "connected marketplace": <ConnectedApps initialMarketplace onBack={() => setActiveNav("home")} />,
    "account billing": (
      <AccountBilling
        onBack={() => setActiveNav("home")}
        accountName={companyName}
        accountId={accountNumber}
      />
    ),
    "account defaults": (
      <AccountDefaults
        onBilling={() => setActiveNav("account billing")}
        accountId={accountNumber}
        accountName={companyName}
      />
    ),
    "audit log": <AuditLog />,
    "notification preferences": <NotificationPreferences />,
    "product updates": (
      <ProductUpdates
        onBack={() => setActiveNav("home")}
        onNotifications={() => setActiveNav("notification preferences")}
      />
    ),
    "users & teams": <UsersTeams />,
    "data model": (
      <DataModel
        onNavigate={setActiveNav}
        accountNumber={accountNumber}
      />
    ),
    "event management": <EventManagement />,
  };

  if (activeNav === "documentation") return <DeveloperDocsHome onBack={() => setActiveNav("design manager")} onChangelog={() => setActiveNav("developer changelog")} />;

  if (activeNav === "developer changelog") return <DeveloperChangelog onBack={() => setActiveNav("design manager")} />;

  return (
    <div className="hs-page">
      {/* Top Bar */}
      <header className="hs-topbar">
        <div className="hs-topbar-left">
          <Link to="/" className="hs-brand-btn" title="Back to HubSpot Accounts">
            <svg className="hs-hubspot-mark" viewBox="0 0 28 28" aria-hidden="true">
              <path
                fill="#ff7a59"
                d="M20.8 9.6V6.3a2.4 2.4 0 0 0 1.4-2.2 2.4 2.4 0 1 0-4.8 0c0 1 .6 1.8 1.4 2.2v3.3a6.5 6.5 0 0 0-3.2 1.5l-8.4-6.5a2.8 2.8 0 0 0 .1-.8 2.8 2.8 0 1 0-2.8 2.8c.6 0 1.1-.2 1.6-.5l8.2 6.4a6.5 6.5 0 0 0-.1 6.2l-2.6 2.6a2.3 2.3 0 0 0-.7-.1 2.4 2.4 0 1 0 2.4 2.4c0-.3-.1-.5-.1-.7l2.5-2.5a6.5 6.5 0 1 0 5.1-10.8Zm-1.1 9.6a3.2 3.2 0 1 1 0-6.4 3.2 3.2 0 0 1 0 6.4Z"
              />
            </svg>
          </Link>

          <div className="hs-search-wrap">
            <div className={`hs-search-box ${searchFocused ? "is-focused" : ""}`}>
              <input
                ref={searchInputRef}
                type="search"
                placeholder="Find in HubSpot"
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
          <button type="button" className="hs-top-icon" title="Create">
            <NavIcon type="plus" />
          </button>
          <button type="button" className="hs-top-icon" title="Calls">
            <NavIcon type="phone" />
          </button>
          <button type="button" className="hs-top-icon" title="Marketplace">
            <NavIcon type="store" />
          </button>
          <button type="button" className="hs-top-icon" title="Help">
            <NavIcon type="help" />
          </button>
          <button
            type="button"
            className="hs-top-icon"
            title="Settings"
            aria-label="Settings"
            onClick={() => setActiveNav("calendar preferences")}
          >
            <NavIcon type="settings" />
          </button>
          <button type="button" className="hs-top-icon hs-has-dot" title="Notifications">
            <NavIcon type="bell" />
            <span className="hs-notif-dot" />
          </button>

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
                {companyName.charAt(0).toUpperCase()}
              </span>
              <span className="hs-account-name">{companyName}</span>
              <span className="hs-account-caret">▾</span>
            </button>

            {accountOpen && (
              <div className="hs-account-menu" role="menu">
                <div className="hs-account-who">
                  <span className="hs-account-avatar-lg">
                    {ownerName.charAt(0).toUpperCase()}
                  </span>
                  <div>
                    <strong>{ownerName}</strong>
                    {ownerEmail && <span className="hs-account-mail">{ownerEmail}</span>}
                  </div>
                </div>
                <button type="button" className="hs-account-item is-link" role="menuitem">
                  Profile &amp; Preferences
                </button>

                <div className="hs-account-section">
                  <small>Account</small>
                  <b>{companyName}</b>
                  <span>{accountNumber}</span>
                </div>

                <button type="button" className="hs-account-item" role="menuitem" onClick={() => goTo("home")}>
                  Start Guide
                </button>
                <Link to="/account" className="hs-account-item" role="menuitem">
                  Switch account
                </Link>

                <div className="hs-account-divider" />
                <button type="button" className="hs-account-item" role="menuitem" onClick={() => goTo("starter")}>
                  Pricing &amp; Features
                </button>
                <button type="button" className="hs-account-item" role="menuitem">
                  Account &amp; Billing
                </button>

                <div className="hs-account-divider" />
                <button type="button" className="hs-account-item" role="menuitem">
                  Product Updates
                </button>
                <button type="button" className="hs-account-item" role="menuitem">
                  HubSpot Academy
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
                style={moreOpen || MORE_MENU_CATEGORIES.some(c => c.direct === activeNav || c.items.some(item => navKey(item.label) === activeNav && !RAIL_ITEMS.some(rail => rail.key === activeNav))) ? { outline: "1px solid #ff5c00", outlineOffset: "-1px" } : undefined}
                onClick={() => {
                  if (!moreOpen) {
                    const category = MORE_MENU_CATEGORIES.find((c) =>
                      c.direct === activeNav || c.items.some((item) => navKey(item.label) === activeNav)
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
                  className={`hs-flyout-cat ${activeMoreCat === cat.id ? "is-active" : ""} ${cat.direct === activeNav || cat.items.some(item => navKey(item.label) === activeNav) ? "is-current-category" : ""}`}
                  onMouseEnter={() => setActiveMoreCat(cat.id)}
                  onFocus={() => setActiveMoreCat(cat.id)}
                  onClick={() => cat.direct ? goTo(cat.direct) : setActiveMoreCat(cat.id)}
                >
                  <span>{cat.label}</span>
                  <span style={{display:"inline-flex",alignItems:"center",justifyContent:"center",width:16,flexShrink:0,color:"#fff"}}>{cat.direct ? <MorePin /> : <svg width="14" height="14" viewBox="0 0 16 16" fill="none" aria-hidden="true"><path d="M6 3.5 10.5 8 6 12.5" stroke="currentColor" strokeWidth="1.3" strokeLinecap="round" strokeLinejoin="round" /></svg>}</span>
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
                      activeNav === navKey(item.label) ? "is-selected" : ""
                    }`}
                    aria-current={activeNav === navKey(item.label) ? "page" : undefined}
                    onClick={() => {
                      goTo(navKey(item.label));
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
            ["calendar", "meetings scheduler", "podcasts", "case studies", "embeds", "remix", "videos", "web traffic analytics", "lead scoring", "social", "campaigns", "pages", "landing pages", "blog", "memberships", "developer projects", "design manager", "workflows", "starter", "segments", "message templates", "snippets", "playbooks", "ads", "seo", "documents", "sequences", "forecast", "sales analytics", "contracts", "invoices", "payments", "subscriptions", "payment links", "revenue agent", "quotes", "billing portal", "chatflows", "help desk", "data integration", "data enrichment", "data quality", "data studio", "data agent", "context", "customer success", "customer agent", "knowledge base", "customer portal", "feedback surveys", "service analytics", "account billing", "account defaults", "audit log", "connected apps", "connected marketplace", "data model", "event management", "notification preferences", "product updates", "users & teams"].includes(activeNav)
              ? "hs-campaign-sheet"
              : ""
          }`}
          key={activeNav}
          ref={activeNav === "home" ? homeSheetRef : undefined}
          onScroll={activeNav === "home" ? updateHomeScrollProgress : undefined}
          style={(                    ["calendar", "meetings scheduler", "calendar preferences", "podcasts", "case studies", "embeds", "remix", "videos", "seo", "social", "lead scoring", "web traffic analytics", "memberships", "developer projects", "design manager", "sales workspace", "prospecting agent", "documents", "sequences", "forecast", "sales analytics", "contracts", "invoices", "payments", "subscriptions", "payment links", "revenue agent", "quotes", "billing portal", "chatflows", "help desk", "data integration", "data enrichment", "data quality", "data studio", "data agent", "context", "customer success", "customer agent", "knowledge base", "customer portal", "feedback surveys", "service analytics", "account billing", "account defaults", "audit log", "connected apps", "connected marketplace", "data model", "event management", "notification preferences", "product updates", "users & teams"].includes(activeNav)) ? { padding: 0, margin: 0, minWidth: 0, minHeight: 0, overflow: "hidden", display: "flex", flexDirection: "column" } : activeNav === "brand" ? { padding: 0, margin: 0, minWidth: 0, minHeight: 0, display: "flex", flexDirection: "column", overflow: "hidden" } : activeNav === "buyer intent" ? { padding: "16px", margin: 0, minWidth: 0, minHeight: 0, display: "flex", flexDirection: "column", overflow: "hidden", background: "#efefef" } : activeNav === "forms" ? { padding: 0, margin: 0, borderRadius: "16px 0 0 0", background: "#fff", minWidth: 0, minHeight: 0, overflowX: "hidden", overflowY: "auto" } : undefined}
        >
          {activeNav === "contacts" ? (
            <AccountContact onBack={() => setActiveNav("home")} />
          ) : activeNav === "calendar preferences" ? (
            <CalendarPreferences onBack={() => setActiveNav("home")} />
          ) : activeNav === "companies" ? (
            <Companies />
          ) : activeNav === "orders" ? (
            <Orders />
          ) : activeNav === "products" ? (
            <Products onSetupPayments={() => setActiveNav("revenue hub")} />
          ) : activeNav === "tickets" ? (
            <Tickets onSetupPayments={() => setActiveNav("revenue hub")} />
          ) : activeNav === "deals" ? (
            <Deals />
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
            <MeetingsScheduler />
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
            <RevenueAgent />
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
          ) : activeNav === "data enrichment" ? (
            <DataEnrichment onNavigate={goTo} />
          ) : activeNav === "data quality" ? (
            <DataQuality />
          ) : activeNav === "data studio" ? (
            <DataStudio />
          ) : activeNav === "data agent" ? (
            <DataAgent onNavigate={(key) => goTo(key.replace(/-/g, " "))} />
          ) : activeNav === "context" ? (
            <AIContext
              accountNumber={accountNumber}
              ownerName={ownerName}
              ownerEmail={ownerEmail}
              onNavigate={goTo}
            />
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
            <Calendar onNavigate={setActiveNav} />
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
          ) : activeNav === "developer projects" ? (
            <DeveloperProjects onNavigate={setActiveNav} />
          ) : activeNav === "memberships" ? (
            <Memberships />
          ) : activeNav === "blog" ? (
            <Blog onNavigate={setActiveNav} />
          ) : activeNav === "revenue hub" ? (
            <Revenue onNavigate={setActiveNav} />
          ) : activeNav === "starter" ? (
            <StarterUpgrade />
          ) : activeNav === "workflows" ? (
            <Workflows />
          ) : activeNav === "dashboards" ? (
            <ReportsDashboard />
          ) : developerPageViews[activeNav] ? (
            developerPageViews[activeNav]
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
          <aside className="hs-breeze-drawer" aria-label="Breeze AI Assistant">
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