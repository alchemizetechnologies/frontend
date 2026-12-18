import { useEffect, useRef, useState } from "react";
import PricingCurrency from "./PricingCurrency";
import { usePricingCurrency } from "./usePricingCurrency";
import hubPlans from "./hubPlans.json";
import { ProductPricing } from "./ProductPricing";
import StarterPrice from "./StarterPrice";
import { StarterDetails, PlatformPricing } from "./PlatformPricing";
import SmartCrmPricing from "./SmartCrmPricing";
import { Link, useParams, useLocation } from "react-router-dom";
import { read, sample } from "../developer/teamPreview";
import "./PricingForYou.css";

const sections = [
  ["Recommended", ["For You", "for-you"]],
  ["Platform Solutions", ["Customer Platform", "customer-platform"], ["Free Tools", "free-tools"], ["alchemizetechnologies for Marketers", "marketers"]],
  ["Products", ["Smart CRM", "smart-crm"], ["Marketing", "marketing"], ["Sales", "sales"], ["Service", "service"], ["Content", "content"], ["Data", "data"], ["Revenue", "revenue"]]
];

export default function PricingForYou({ onPayments, page = "for-you", smartCrm, companyName, ownerName, limits, billing, setBilling, price, buy, sales }) {
  const currency = usePricingCurrency();
  const hub = Object.hasOwn(hubPlans, page);
  const { accountNumber } = useParams();
  const { search, hash } = useLocation();
  const url = slug => "/pricing/" + accountNumber + "/" + slug + search;
  const [chat, setChat] = useState(smartCrm ? "" : "welcome");
  const compare = useRef(null);
  useEffect(() => {
    if (hash === "#compare") compare.current?.scrollIntoView();
  }, [hash, smartCrm]);
  const annual = billing === "annual";
  const offer = { annual, price, setBilling, buy, sales };
  const users = read("alchemize-users-preview", sample).filter(user => user.status !== "Deactivated").length;
  const capacity = read("alchemize-seat-preview", 2);
  const metrics = limits.map(([title, used, max, unit, upgrade]) =>
    ({title, used: unit === "users" ? users : used, max: unit === "users" ? capacity : max, unit, upgrade}));
  const initials = companyName.split(/\s+/).slice(0,2).map(word => word[0]).join("").toUpperCase();
  const name = ownerName === "Account owner" ? "there" : ownerName.split(" ")[0];
  const scroll = ref => ref.current.scrollIntoView({behavior:"smooth", block:"start"});

  return <div className="pf-layout">
    <nav aria-label="Pricing">
      {sections.map(([heading, ...links]) => <section key={heading}>
        <h2>{heading}</h2>
        {links.map(([label, path]) => (
          <Link key={label} aria-current={page === path ? "page" : undefined}
              to={path.startsWith("/") ? path : url(path)}>{label}</Link>))}
      </section>)}
      {hub && <PricingCurrency {...currency}/>}
    </nav>
    {page === "marketers" || page === "marketing" || hub ? <ProductPricing currency={currency} onPayments={onPayments} page={page} {...offer}/> : smartCrm ? <SmartCrmPricing {...{annual, price, setBilling, buy, sales}} /> : page !== "for-you" ?
      <PlatformPricing {...offer} free={page === "free-tools"} metrics={metrics} /> : (
    <div className="pf-content">
      <div className="pf-hero">
        <div>
          <div className="pf-label">alchemizetechnologies Starter <span>Personalized for you</span></div>
          <h1>More customers. Less chaos.</h1>
          <p>Grow faster with Starter. Get higher limits and more powerful tools to build demand, close deals, and automate the tasks you dread.</p>
          <StarterPrice {...offer} />
          <div className="pf-actions">
            <button onClick={buy}>Buy now</button>
            <button onClick={() => scroll(compare)}>See why it’s worth it ↓</button>
          </div>
        </div>
        <aside>
          <div className="pf-company"><span>{initials}</span>
            <div><strong>{companyName}</strong>Free Plan · {users} {users === 1 ? "user" : "users"}</div>
          </div>
          {metrics.filter(item => ["users","deal pipelines","ticket pipelines"].includes(item.unit)).map(({unit,used,max}) =>
            <div key={unit} className="pf-meter" data-full={used >= max}>
              <div>{unit}<small>{Math.round(used / Math.max(1,max)*100)}% complete</small><b>{used} / {max}</b></div>
              <div role="progressbar" aria-label={unit} aria-valuenow={Math.min(100,Math.round(used / Math.max(1,max)*100))}><i style={{width: Math.min(100, used / Math.max(1,max) * 100) + "%"}} /></div>
            </div>)}
        </aside>
      </div>
      <section id="compare" ref={compare} className="pf-compare">
        <h2>Your account, before and after</h2>
        <p>See exactly what changes when you upgrade.</p>
        <StarterDetails {...offer} featuresUrl={url("free-tools") + "#features"} />
      </section>
    </div>
    )}
    <div className="pf-help">
      {chat && <div><span aria-hidden="true">🤖</span>
        <button aria-label="Close help" onClick={() => setChat("")}>×</button>
        Hi {name}, need help choosing a plan? I’m here to help! 😊
        {chat === "options" && <button onClick={sales}>Talk to Sales →</button>}
      </div>}
      <button aria-label="Plan help" aria-expanded={chat === "options"} onClick={() => setChat(chat === "options" ? "" : "options")}>
        <svg width="30" height="30" viewBox="0 0 30 30" fill="none" stroke="currentColor" strokeWidth="2" strokeLinejoin="round">
          <path d="M4 6h17q3 0 3 3v10q0 3-3 3H10l-6 5zM9 2h16q3 0 3 3v11"/>
        </svg>
      </button>
    </div>
  </div>;
}
