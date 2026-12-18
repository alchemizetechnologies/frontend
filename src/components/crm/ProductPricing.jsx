import { useRef, useState } from "react";
import { Catalog } from "./PlatformPricing";
import hubPlans from "./hubPlans.json";
import products from "./marketingPlans.json";
import "./ProductPricing.css";

const crmApps = ["Microsoft Teams", "Zoom", "Zapier", "Zendesk", "Mailchimp"];
const marketingApps = ["Amplitude", "Jira", "Adobe Express", "Aircall", "LinkedIn", "Microsoft Teams"];

export function SalesHelp({children}) {
  const [shown, show] = useState(false);
  return <div className="pp-help">
    <strong>{children}</strong>
    {shown ? <a href="tel:+18884827768">+1 888 482 7768</a> :
      <button onClick={() => show(true)}>See phone number</button>}
  </div>;
}

export function ProductFooter({crm = false, hub}) {
  return <div className="pp-footer">
    <p>View the <a href="https://legal.hubspot.com/hubspot-product-and-services-catalog" target="_blank" rel="noopener noreferrer">Product &amp; Services Catalog ↗</a> for full technical limits and definitions.</p>
    <h2>Seamlessly integrate your apps</h2>
    <p>Over 2,000 leading apps and web services available</p>
    <div className="pc-integrations">{(crm ? crmApps : marketingApps).map(app => <span key={app}>{app}</span>)}</div>
    <h2>Frequently asked questions</h2>
    {hub ? <HubQuestions hub={hub}/> : crm ? <>
      <details><summary>How many alchemizetechnologies Credits are included?</summary>Smart CRM Professional includes 3,000 credits. Enterprise includes 5,000.</details>
      <details><summary>How does Professional billing work?</summary>Both options have an annual commitment. Pay ₹4,170 per seat each month or pay annually at ₹3,753 per seat per month.</details>
      <details><summary>Which plan includes custom objects?</summary>Enterprise includes up to 10 object definitions and 1,000,000 total custom object records.</details>
    </> : <>
      <details><summary>How many marketing contacts are included?</summary>Professional includes 2,000 marketing contacts. Enterprise includes 10,000.</details>
      <details><summary>Is onboarding included in the price?</summary>Professional and Enterprise require a separate one-time onboarding fee.</details>
    </>}
    <SalesHelp>Still have questions about how alchemizetechnologies’s software can help your business?</SalesHelp>
  </div>;
}

export function ProductPricing({currency, onPayments, page, annual, setBilling, buy, sales}) {
  const hub = hubPlans[page];
  const {title,intro,plans,catalog,aeo,banner} = hub || products[page];
  const format = hub ? currency.format : value => value;
  const amount = plan => format(annual || !plan.monthly ? plan.annual : plan.monthly);
  const payments = useRef(null);
  function purchase(plan) {
    if (plan.name === "Starter" && (!hub || currency.code === "INR")) return buy();
    openPreview(title + " " + plan.name + " · " + amount(plan));
  }
  const dialog = useRef(null);
  const [preview,setPreview] = useState("");
  function openPreview(label) {
    setPreview(label);
    dialog.current.showModal();
  }
  return <div className={`pf-content pc-platform pp-marketing${page === "data" ? " pp-data-hub" : ""}`}>
    {banner && <div className="pc-offer"><div><h2>{banner[0]}</h2>{format(banner[1])}</div>
      <button className="pc-primary" onClick={banner[2] === "Buy now" ? () => purchase(plans[0]) : sales}>{banner[2]}</button>
    </div>}
    {aeo && <div className="pc-offer"><div><h2>Save up to 65% on Starter</h2>
      Smarter tools, lower price. Get special Starter pricing when you choose a monthly or annual subscription. New customers only. Select offers available for a limited time.</div>
      <button className="pc-primary" onClick={buy}>Buy now</button></div>}
    <h1>{title}</h1><p>{intro}</p>
    {page === "revenue" && <p>Billing and payments are available across all plans. <button className="pc-link" onClick={() => payments.current.scrollIntoView({behavior:"smooth"})}>See payments pricing ↓</button></p>}
    {hub && currency.code !== "INR" && <p className="pp-estimate">Approximate {currency.code} prices using fixed demo rates. Original prices are in INR.</p>}
    <div className="pc-grid pp-plan-grid">
      {plans.map(plan => {
        const starter = plan.name === "Starter";
        return <article key={plan.name} className={starter ? "pc-recommended" : ""}>
          {starter && <small>RECOMMENDED</small>}
          <h2>{plan.name}</h2><p>{plan.description}</p>
          {starter && annual && <strong>Limited-time offer · 65% off</strong>}
          <small>Starts at</small>
          <div className="pc-amount" aria-live="polite">{amount(plan)}</div>
          {annual && plan.monthly && <del>{format(plan.monthly)}</del>}
          {plan.seats.map(text => <span key={text}>{format(text)}</span>)}
          {plan.monthly && <div className="pc-toggle" role="group" aria-label={plan.name + " billing period"}>
            <button aria-pressed={!annual} onClick={() => setBilling("monthly")}>Pay Monthly<small>Commit {starter ? "monthly" : "annually"}</small></button>
            <button aria-pressed={annual} onClick={() => setBilling("annual")}>Pay Annually<small>Best value</small></button>
          </div>}
          {(starter || plan.purchase) && <button className="pc-primary" onClick={() => purchase(plan)}>Buy now</button>}
          <button className={starter || plan.purchase ? "pc-secondary" : "pc-primary"} onClick={sales}>Talk to Sales</button>
          {!starter && <button className="pc-secondary" onClick={() => openPreview(title + " " + plan.name + " · 14-day trial")}>Start 14-day trial</button>}
          <strong>{plan.credits}</strong>{plan.contacts && <b>{plan.contacts}</b>}
          <b>{plan.includes}</b>
          <ul>{plan.features.map((feature,index) => <li key={feature}>{feature}{starter && index + 1 === (plan.split ?? 1) && <div><b>And</b></div>}</li>)}</ul>
          {plan.note && <small>{plan.note}</small>}
        </article>;
      })}
    </div>
    <small>*Price shown in INR and subject to applicable tax.</small>
    {aeo && <section className="pc-final">
      <div><strong>alchemizetechnologies AEO · New</strong><h2>{aeo.title}</h2><p>{aeo.intro}</p>
        <ul>{aeo.features.map(feature => <li key={feature}>{feature}</li>)}</ul>
        <b>3× increase in lead conversion rate from AI, at alchemizetechnologies</b></div>
      <div><h2>₹4,170/mo</h2><strong>₹3,753/mo if you pay annually</strong><p>{aeo.limit}</p>
        <button className="pc-primary" onClick={() => openPreview("alchemizetechnologies AEO · " + (annual ? "₹3,753/mo billed annually" : "₹4,170/mo"))}>Buy now</button>
        <button className="pc-secondary" onClick={() => openPreview("alchemizetechnologies AEO · 28-day trial")}>Start 28-day trial</button>
        <small>No additional subscription required. Also included in Marketing Hub Professional and Enterprise.</small></div>
    </section>}
    <h2>alchemizetechnologies Credits</h2><p>Power features and agents that do work for you. Buy credits in packs or pay as you go.</p>
    <div className="pc-grid pp-credit-grid">
      <article><h3>Simple</h3>Credits are used when features take action. Review each action and pause features when priorities change.</article>
      <article><h3>Predictable</h3>Set spending limits by feature and adjust them as your needs change.</article>
      <article><h3>Customer Agent</h3>Answer questions across chat, email, forms and calling. Escalate conversations to your team when needed.<strong>65%+ of conversations resolved automatically</strong>39% faster ticket resolution vs. teams not using Customer Agent.</article>
    </div>
    <SalesHelp>Need help choosing a plan?</SalesHelp>
    <Catalog groups={catalog} tiers={plans.map(plan => plan.name)} planHeader={
      <div className="pc-cells pp-tier-summary">
        {plans.map(plan => <div key={plan.name}>
          <b>{plan.name}</b>
          <span>{amount(plan)}</span>
          {plan.name === "Starter" || plan.purchase ? <button className="pc-primary" onClick={() => purchase(plan)}>Buy now</button>
            : <button className="pc-secondary" onClick={sales}>Talk to Sales</button>}
        </div>)}
      </div>
    }/>
    {page === "revenue" && <section ref={payments} className="pc-final">
      <div><h2>Complete your quote-to-cash process with payments</h2>
        <p>Collect payments from quotes, contracts, invoices, and payment links within Revenue Hub.</p>
        <strong>Keep your existing Stripe account.</strong>
        <p>Keep your standard or negotiated processing fees, plus a 0.75% platform fee per transaction. Additional fees may apply.</p>
        <a className="pc-link" href="https://stripe.com/pricing" target="_blank" rel="noopener noreferrer">See Stripe’s standard fees ↗</a>
      </div>
      <div><strong>Payment methods</strong><p>Credit and debit cards, Apple Pay, Google Pay, ACH, PADs and SEPA Direct Debit.</p>
        <p>130+ currencies. Available with Free, Starter, Professional and Enterprise Hubs.</p>
        <button className="pc-primary" onClick={onPayments}>Set up payments</button></div>
    </section>}
    <ProductFooter hub={hub}/>
    <dialog className="pp-preview" ref={dialog}><h2>{preview}</h2><p>Preview only. No trial, purchase or charge will be made.</p>
      <button className="pc-secondary" onClick={() => dialog.current.close()}>Close</button>
      <button className="pc-primary" onClick={() => {dialog.current.close(); sales();}}>Talk to Sales</button>
    </dialog>
  </div>;
}

function HubQuestions({hub}) {
  const [first, second] = hub.plans;
  return <div className="pp-hub-questions">
    <details><summary>How many alchemizetechnologies Credits are included with {hub.title}?</summary>
      {hub.plans.map(plan => <p key={plan.name}>{plan.name} · {plan.credits}</p>)}
    </details>
    <details><summary>What does {second.name} add to {first.name}?</summary>
      {second.features.join(", ")}.
    </details>
    {hub.title === "Revenue Hub" && <>
      <details><summary>Which is a better fit for me: alchemizetechnologies payments or Stripe?</summary>
        If you already use Stripe and want to keep your processing agreement, compare the Stripe option with alchemizetechnologies payments based on your payment methods, location and fees.
      </details>
      <details><summary>For Stripe payment processing, can I keep the existing payment processing rates we negotiated with Stripe?</summary>
        The Stripe option shown here keeps your existing processing rates and adds a 0.75% alchemizetechnologies platform fee per transaction.
      </details>
      <details><summary>Do I need to use all of Revenue Hub (Quotes with CPQ, Billing, and Payments) together?</summary>
        No. Billing and payments are available across plans. Quoting is available with Professional and Enterprise.
      </details>
    </>}
  </div>;
}
