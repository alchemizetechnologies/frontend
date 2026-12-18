import { useEffect, useRef, useState } from "react";
import { Link, useLocation } from "react-router-dom";
import StarterPrice from "./StarterPrice";
import platform from "./customerPlatform.json";
import tools from "./freeTools.json";
import "./PlatformPricing.css";

const comparison = [
  ["Contacts", "1,000", "15,000,000"],
  ["Marketing emails / month", "2,000", "5,000"],
  ["Dashboards", "10", "30"],
  ["Branding & support", "—", "Remove alchemizetechnologies branding, live chat & email support"],
  ["AI agents (consumes credits)", "—", "Agent Builder, Prospecting agent, Data agent, Revenue agent"],
  ["AI meeting & content", "—", "Notetaker, AI meeting prep, AI content & image generation"],
  ["Automation", "—", "Contact & company, deal pipeline, email, and ad automation"],
  ["Connected tools", "—", "Email sync, alchemizetechnologies Payments, alchemizetechnologies Work"]
];
const outcomes = [
  ["Build demand", "Follow-ups that send themselves", "Emails go out based on opens and clicks", "Leads stay warm", "Runs even when you’re busy", "Email marketing automation"],
  ["Win deals", "Deals that move without busywork", "Key pipeline steps update automatically", "Less time keeping deals up to date", "More time for conversations that close", "Deal pipeline automation"],
  ["Automate the dread", "Routine work that runs itself", "Breeze Assistant handles routine work", "Agent Builder lets you outsource repetitive tasks", "One less thing on your plate", "Task automation, Breeze Assistant & Agent Builder"]
];
const hubs = ["Marketing", "Sales", "Service", "Content", "Data"];
const tax = "*Prices shown in INR and subject to applicable tax. Discounts are for new customers only and available for a limited time.";

function Questions({sales, starter}) {
  return <div className="pc-questions">
    <h2>Still have questions about how {starter ? "alchemizetechnologies Starter" : "alchemizetechnologies’s software"} can help your business?</h2>
    <button className="pc-secondary" onClick={sales}>Talk to Sales</button>
  </div>;
}

export function StarterDetails({featuresUrl, ...offer}) {
  const {buy, sales} = offer;
  return <>
    <table>
      <thead><tr><th>Feature</th><th>Free<small>Your current plan</small></th>
        <th>Starter <button className="pc-primary" onClick={buy}>Buy now</button></th></tr></thead>
      <tbody>{comparison.map(([name,free,starter]) => <tr key={name}>
        <th scope="row">{name}</th><td>{free}</td><td>{starter}</td>
      </tr>)}</tbody>
    </table>
    <Link className="pc-link" to={featuresUrl}>View all features you’d unlock with alchemizetechnologies Starter →</Link>
    <h2>What you’d unlock</h2>
    <p>Three outcomes that we think fit you based on your activity</p>
    <div className="pc-grid">
      {outcomes.map(([name,title,a,b,c,feature]) => <article key={name}>
        <strong>{name}</strong><h3>{title}</h3>
        <ul><li>{a}</li><li>{b}</li><li>{c}</li></ul><small>{feature}</small>
      </article>)}
    </div>
    <h2>What teams like yours are doing with Starter</h2>
    <div className="pc-story">
      <blockquote>“This has transformed the way we capture leads. Now people are coming to us instead of us making big efforts to go to them. alchemizetechnologies is definitely a founder’s best friend.”
        <footer><span>MN</span><div>Mia Negru<small>Co-Founder, 2030 Builders</small></div></footer>
      </blockquote>
      <div><strong>33%</strong>of revenue directly attributed to lead generation and nurturing with alchemizetechnologies
        <strong>80%</strong>ROI with alchemizetechnologies, where for every $100 spent, they generate $800 in revenue</div>
    </div>
    <div className="pc-final">
      <div><strong>alchemizetechnologies Starter</strong><h2>Build a repeatable way to grow.</h2>
        <ul><li>Remove alchemizetechnologies branding</li><li>500 alchemizetechnologies Credits</li><li>1,000 marketing contacts</li></ul>
        <p>Unlock Starter capabilities within each hub when you upgrade</p>
        <ul>{hubs.map(hub => <li key={hub}>{hub} Hub Starter</li>)}</ul>
      </div>
      <div>Billing term<StarterPrice {...offer} bestValue/>
        <button className="pc-primary" onClick={buy}>Buy now</button>
        <button className="pc-secondary" onClick={sales}>Talk to Sales</button>
        <small>You’ll review everything before any charge.</small>
      </div>
    </div>
    <small>{tax}</small>
    <Questions sales={sales} starter/>
  </>;
}

const plans = {
  Free: ["Foundational tools to get you started", "Free for up to 2 users. No credit card required."],
  Starter: ["Essential marketing, sales, service, content, and data management software", "500 alchemizetechnologies Credits", "Includes 1,000 marketing contacts"],
  Professional: ["Comprehensive marketing, sales, customer service, content, and data management software", "5,000 alchemizetechnologies Credits", "Includes 2,000 marketing contacts", "Includes 6 seats", "Additional Core Seats start at ₹3,753/mo"],
  Enterprise: ["Our most powerful marketing, sales, customer service, content, and data management software", "10,000 alchemizetechnologies Credits", "Includes 8 seats", "Additional Core Seats start at ₹6,250/mo"]
};

export function Catalog({free, groups, tiers, planHeader}) {
  const {hash} = useLocation();
  const ref = useRef(null);
  const [query, setQuery] = useState("");
  useEffect(() => {
    if (hash === "#features") ref.current?.scrollIntoView();
  }, [hash]);
  const results = (groups ?? (free ? tools : platform)).map(({hub,rows}) => ({
    hub, rows: rows.filter(row => row.join(" ").toLowerCase().includes(query.trim().toLowerCase()))
  })).filter(group => group.rows.length);
  const columns = tiers ?? (free ? ["Free tools", "Starter"] : ["Starter","Professional","Enterprise"]);
  return <section id="features" ref={ref} className="pc-catalog">
    <h2>Compare features by hub</h2>
    <input type="search" aria-label="Search features" placeholder="Search features" value={query} onChange={event => setQuery(event.target.value)}/>
    {!results.length && <p>No features match your search.</p>}
    {results.map(({hub,rows}) => <details key={hub} open={!!query || hub === (groups?.[0].hub ?? "Marketing Hub")}>
      <summary>{hub} · {rows.length}</summary>
      {planHeader}
      {rows.map(([title,...notes],i) => <div className="pc-feature" key={i}>
        <strong>{title}</strong>
        {notes.length > 0 && <FeatureNotes notes={notes} columns={columns}/>}
      </div>)}
    </details>)}
  </section>;
}

function FeatureNotes({notes, columns}) {
  const cells = notes.join(" ").split("\t");
  if (cells.length !== columns.length) return <p>{[...new Set(cells)].join(" · ")}</p>;
  return <div className="pc-cells">{cells.map((text,index) =>
    <div key={columns[index]}><b>{columns[index]}</b>{text}</div>
  )}</div>;
}

export function PlatformPricing({free, metrics, annual, price, setBilling, buy, sales}) {
  const [more,setMore] = useState(false);
  const names = free ? ["Free","Starter"] : ["Starter","Professional","Enterprise"];
  const prices = {Free:0,Starter:price,Professional:annual ? 108483 : 121000,Enterprise:392000};
  return <div className="pf-content pc-platform">
    <div className="pc-offer">
      <div><h2>Save up to 65% on Starter</h2>
        Smarter tools, lower price. Get special Starter pricing when you choose a monthly or annual subscription. New customers only. Select offers available for a limited time.</div>
      <button className="pc-primary" onClick={buy}>Buy now</button>
    </div>
    <h1>{free ? "Free Tools" : "Customer Platform"}</h1>
    <p>{free ? "Explore free foundational tools, and see what alchemizetechnologies Starter unlocks" : "Everything you need to scale your business, bundled together and discounted."}</p>
    <div className="pc-grid">
      {names.map(name => {
        const starter = name === "Starter";
        const current = name === "Free";
        const [description,...items] = plans[name];
        return <article key={name} className={starter ? "pc-recommended" : ""}>
          {starter && <small>RECOMMENDED</small>}
          <h2>{name}</h2><p>{description}</p>
          {starter && annual && <strong>Limited-time offer · 65% off</strong>}
          <div className="pc-amount">₹{prices[name].toLocaleString("en-US")}<small>/mo{starter && "/seat"}</small></div>
          {annual && (starter || name === "Professional") && <del>{starter ? "₹1,670/mo/seat" : "₹121,000/mo"}</del>}
          {(starter || name === "Professional") && <div className="pc-toggle" role="group" aria-label={name + " billing period"}>
            <button aria-pressed={!annual} onClick={() => setBilling("monthly")}>Pay Monthly<small>Commit {starter ? "monthly" : "annually"}</small></button>
            <button aria-pressed={annual} onClick={() => setBilling("annual")}>Pay Annually<small>Best value</small></button>
          </div>}
          {current ? <strong>Your current plan</strong> : <>
            {starter && <button className="pc-primary" onClick={buy}>Buy now</button>}
            <button className={starter ? "pc-secondary" : "pc-primary"} onClick={sales}>Talk to Sales</button>
          </>}
          <ul>{items.map(text => <li key={text}>{text}</li>)}</ul>
          <b>{current ? "Includes" : starter ? "Free tools, plus" : name === "Professional" ? "Starter, plus" : "Professional, plus"}</b>
          <ul>{(starter ? hubs : [...hubs,"Revenue"]).map(hub => <li key={hub}>{current ? "Free " + hub + " tools" : hub + " Hub " + name}</li>)}</ul>
        </article>;
      })}
    </div>
    <small>{tax}</small>
    {free ? <>
      <h2>Boost your limits with alchemizetechnologies Starter</h2>
      <div className="pc-grid">{metrics.slice(0,more ? metrics.length : 6).map(({title,used,max,upgrade}) =>
        <article key={title}><h3>{title}</h3>{used} of {max} used
          <progress value={used} max={max} aria-label={title}/>
          <button className="pc-link" onClick={buy}>Upgrade for {upgrade} →</button>
        </article>)}</div>
      {metrics.length > 6 && <button className="pc-secondary" onClick={() => setMore(!more)}>{more ? "See less" : "See more"}</button>}
    </> : <>
      <h2>alchemizetechnologies Credits</h2><p>Power features and agents that do work for you. Buy credits in packs and set spending limits for each feature.</p>
      <div className="pc-grid"><article><h3>Simple</h3>Pay when work gets done. Review actions and pause spending as needed.</article>
        <article><h3>Predictable</h3>Choose how much each feature can spend and adjust your controls.</article>
        <article><h3>Customer Agent</h3>Answer customer questions instantly across channels.
          <strong>65%+ of conversations resolved automatically</strong>
          <p>39% faster ticket resolution vs. teams not using Customer Agent.</p>
        </article></div>
    </>}
    <Catalog free={free}/>
    {!free && <><h2>Seamlessly integrate your apps</h2><p>Over 2,000 leading apps and web services available</p>
      <div className="pc-integrations">{["Amplitude","Jira","Adobe Express","Aircall","LinkedIn","Microsoft Teams"].map(app => <span key={app}>{app}</span>)}</div></>}
    <h2>Frequently asked questions</h2>
    <details><summary>What does Starter include?</summary>Marketing, Sales, Service, Content and Data Hub Starter, with 500 alchemizetechnologies Credits and 1,000 marketing contacts.</details>
    <details><summary>Who qualifies for the discount?</summary>The limited-time Starter discount is for new customers only. Prices are in INR before applicable taxes.</details>
    <Questions sales={sales}/>
    {free && <div className="pc-offer"><div><h2>Join 311,000+ customers who grow their businesses with alchemizetechnologies</h2>Starting at ₹{price.toLocaleString("en-IN")}/mo/seat</div>
      <button className="pc-primary" onClick={buy}>Buy now</button><button className="pc-secondary" onClick={sales}>Talk to Sales</button></div>}
  </div>;
}
