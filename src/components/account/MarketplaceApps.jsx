import { useRef, useState } from "react";
import { FiArrowLeft, FiChevronLeft, FiChevronRight, FiX } from "react-icons/fi";
import { FaMicrosoft, FaSlack } from "react-icons/fa6";
import { VscOpenai } from "react-icons/vsc";
import {
  SiSurveymonkey, SiClaude, SiGoogledrive, SiGooglemeet, SiGooglecalendar,
  SiGmail, SiShopify, SiZoom, SiMeta, SiFacebook, SiMessenger, SiCalendly,
  SiWordpress, SiWhatsapp, SiStripe, SiZapier, SiMailchimp,
} from "react-icons/si";
import groups from "./marketplaceApps.json";
import "./MarketplaceApps.css";

const logos = [
  ["SurveyMonkey", SiSurveymonkey, "#00b96a"], ["Microsoft", FaMicrosoft, "#008885"],
  ["Claude", SiClaude, "#d97757"], ["ChatGPT", VscOpenai, "#17252d"],
  ["Google Drive", SiGoogledrive, "#13975c"], ["Google Meet", SiGooglemeet, "#078356"],
  ["Google Calendar", SiGooglecalendar, "#2878ec"], ["Gmail", SiGmail, "#d94638"],
  ["Shopify", SiShopify, "#78a52a"], ["Outlook", FaMicrosoft, "#0976d5"],
  ["Zoom", SiZoom, "#2674fb"], ["Meta", SiMeta, "#0064e0"],
  ["Messenger", SiMessenger, "#7855fc"], ["Facebook", SiFacebook, "#1877f2"],
  ["Calendly", SiCalendly, "#006bff"], ["WordPress", SiWordpress, "#2375a3"],
  ["WhatsApp", SiWhatsapp, "#11a553"], ["Stripe", SiStripe, "#635bff"],
  ["Slack", FaSlack, "#611f69"], ["Zapier", SiZapier, "#ff4a00"],
  ["Mailchimp", SiMailchimp, "#24272a"],
];
const listings = groups.flatMap(group => group.items);
const featured = {
  title: "Alchemize Connector for Muse from Meta",
  subtitle: "Featured connector",
  description: "Connect your CRM to Muse from Meta to draft social posts and emails from customer data. Compare campaigns to see which ones brought in customers.",
};

export function AppCard({ item, select }) {
  const [, Icon, color] = logos.find(([name]) => item.title.includes(name)) || [];
  return (
    <button type="button" className="ma-card" onClick={() => select(item)}>
      {item.initials ? <span className="ma-agent-icon" aria-hidden="true">{item.initials}</span> : Icon ? <Icon size={42} color={color} aria-hidden="true" /> :
        <span className="ma-initial" aria-hidden="true">{item.title[0]}</span>}
      <strong>{item.title}</strong>
      <small>{item.subtitle.replace(" | ", "   ·   ")}</small>
      <span className="ma-description">{item.description}</span>
      <b>{item.kind || "App"}</b>
    </button>
  );
}

export function AppRow({ group, select, header, Card = AppCard }) {
  const rail = useRef(null);
  const [position, setPosition] = useState("start");
  function move(direction) {
    const row = rail.current;
    row.scrollBy({ left: direction * (row.firstElementChild.offsetWidth + 16), behavior: "smooth" });
  }
  return (
    <section className="ma-section">
      {header ?? <h2>{group.heading}</h2>}
      <div className="ma-slider">
        <div className="ma-rail" ref={rail} onScroll={({ currentTarget: row }) => {
          setPosition(row.scrollLeft < 2 ? "start" :
            row.scrollWidth - row.clientWidth - row.scrollLeft < 2 ? "end" : "middle");
        }}>
          {group.items.map(item => <Card key={item.title} item={item} select={select} />)}
        </div>
        {position !== "start" && <button className="ma-prev" aria-label={"Previous " + group.heading} onClick={() => move(-1)}><FiChevronLeft /></button>}
        {position !== "end" && <button className="ma-next" aria-label={"Next " + group.heading} onClick={() => move(1)}><FiChevronRight /></button>}
      </div>
    </section>
  );
}

export default function MarketplaceApps({ query, extras }) {
  const [view, setView] = useState("featured");
  const [selected, setSelected] = useState(null);
  const dialog = useRef(null);
  const root = useRef(null);
  function select(item) {
    setSelected(item);
    dialog.current.showModal();
  }
  function changeView(next) {
    setView(next);
    root.current.parentElement.scrollTop = 0;
  }
  const unique = new Map();
  for (const item of [...listings, ...extras]) {
    const key = item.title.replace("Alchemize Technologies", "alchemizretechnologies").toLowerCase();
    if (!unique.has(key)) unique.set(key, item);
  }
  const results = [...unique.values()].filter(item =>
    [item.title, item.subtitle, item.description, item.kind].join(" ").toLowerCase().includes(query));
  return (
    <div className="ma-page" ref={root}>
      {query || view !== "featured" ? <>
        {!query && <button className="ma-pill" onClick={() => changeView("featured")}><FiArrowLeft /> Back to featured apps</button>}
        <h2>{query ? "Search results" : "Explore all apps"} ({results.length})</h2>
        {!results.length && <p>No matching apps. Try another name or category.</p>}
        <div className="ma-grid">{results.map(item => <AppCard key={item.title} item={item} select={select} />)}</div>
      </> : <>
        <section className="ma-banner">
          <div>
            <h2>{featured.title}: Content that resonates with your customers</h2>
            <p>Small businesses are short on hours, not ideas. {featured.description}</p>
            <button className="ma-pill" onClick={() => select(featured)}>Learn more</button>
          </div>
          <div className="ma-photo" aria-hidden="true">
            <img src="/images/card3.jpg" alt="" />
            <div><SiMeta /> Muse <hr />Draft a customer update
              <p>Your summer collection is here. Explore the latest arrivals.</p>
              <b>Social post</b>
            </div>
          </div>
        </section>
        {groups.map((group, index) => <div key={group.heading}>
          {index === 3 && <section className="ma-collection">
            <h2>Explore collections to help you get started</h2>
            <details><summary>Recently updated alchemizretechnologies apps</summary>
              <p>Browse the highlighted integrations in this collection.</p>
              <div className="ma-grid">{["Calendly", "Microsoft SharePoint & OneDrive", "alchemizretechnologies connector for Gemini", "TikTok Ads", "Snapchat Ads"].map(title =>
                <AppCard key={title} select={select} item={unique.get(title.toLowerCase()) || {title, subtitle: "Recently updated apps", description: "Included in the Marketplace collection."}} />)}</div>
            </details>
          </section>}
          <AppRow group={group} select={select} />
        </div>)}
        <section className="ma-end">
          <h2>Explore all apps</h2>
          <p>Discover apps to automate workflows, analyze data, and enhance your Alchemize experience.</p>
          <button className="ma-pill" onClick={() => changeView("all")}>Explore more apps</button>
        </section>
      </>}
      <dialog className="ma-dialog" ref={dialog} aria-labelledby="ma-detail-title">
        <button aria-label="Close" onClick={() => dialog.current.close()}><FiX /></button>
        <h2 id="ma-detail-title">{selected?.title}</h2>
        <small>{selected?.subtitle}</small>
        <p>{selected?.description}</p>
      </dialog>
    </div>
  );
}
