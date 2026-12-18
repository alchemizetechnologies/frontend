import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { plans, comparisonSections } from "../crm/smartCrmPlans";
import Navbar from "../shared/Navbar";
import "./Pricing.css";
import "./SmartCrm.css";

const sidebarSections = [
  ["Platform Solutions", ["Customer Platform", "Free Tools", "Create a Bundle", "alchemizetechnologies for Marketers"]],
  ["Products", ["Smart CRM", "Marketing", "Sales", "Service", "Content", "Data", "Revenue", "Commerce Hub", "Operations Hub", "Breeze", "App Marketplace"]],
];

const faqs = [
  "What is Smart CRM?",
  "How is AI used in Smart CRM?",
  "How does Smart CRM work with other alchemizetechnologies Hubs?",
  "How many alchemizetechnologies Credits do I get with my Smart CRM plan?",
  "What type of support does alchemizetechnologies offer for Smart CRM?",
];

function Check() {
  return <span className="pricing-check" aria-label="Included">✓</span>;
}

export default function SmartCrm() {
  const [annual, setAnnual] = useState(true);
  const [pageScrolled, setPageScrolled] = useState(false);
  const [openFaq, setOpenFaq] = useState(-1);

  useEffect(() => {
    const updateScrollState = () => setPageScrolled(window.scrollY > 110);
    updateScrollState();
    window.addEventListener("scroll", updateScrollState, { passive: true });
    return () => window.removeEventListener("scroll", updateScrollState);
  }, []);

  return (
    <>
      <Navbar hideOnScroll />
      <main className={`pricing-page smart-crm-page${pageScrolled ? " is-scrolled" : ""}`}>
        <aside className="pricing-sidebar">
          {sidebarSections.map(([section, links]) => (
            <section key={section}>
              <h3>{section}</h3>
              {links.map((link) => {
                if (link === "Create a Bundle") {
                  return <Link key={link} to="/pricing/bundle">{link}</Link>;
                }
                if (link === "alchemizetechnologies for Marketers") {
                  return <Link key={link} to="/pricing/marketing-plus">{link}</Link>;
                }
                if (link === "Smart CRM") {
                  return <Link className="active" key={link} to="/pricing/smart-crm">{link}</Link>;
                }
                if (link === "Sales") {
                  return <Link key={link} to="/pricing/sales">{link}</Link>;
                }
                if (link === "Service") {
                  return <Link key={link} to="/pricing/service">{link}</Link>;
                }
                if (link === "Content") {
                  return <Link key={link} to="/pricing/content">{link}</Link>;
                }
                if (link === "Free Tools" || link === "Customer Platform") {
                  return <Link key={link} to="/pricing">{link}</Link>;
                }
                return <a key={link} href={link === "Marketing" ? "#smart-crm-plans" : "#"}>{link}</a>;
              })}
            </section>
          ))}
        </aside>

        <div className="pricing-main">
          <div className="pricing-heading smart-crm-heading">
            <h1><span className="smart-crm-icon" aria-hidden="true" />Smart CRM</h1>
            <p>Customer relationship management tools that make it easy to unify your customer data, teams, and tech stacks.</p>
          </div>

          <div className="plan-grid smart-crm-grid" id="smart-crm-plans">
            {plans.map((plan) => (
              <article className="plan-card smart-crm-card" key={plan.name}>
                <h2>{plan.name}</h2>
                <p className="plan-description">{plan.description}</p>
                <div className="plan-price">
                  <small>Starts at</small>
                  <strong>{plan.price}<span>/mo/seat</span></strong>
                  {plan.oldPrice && <del>{plan.oldPrice}</del>}
                </div>
                {plan.billingToggle ? (
                  <button
                    className={`pay-switch ${annual ? "yearly" : ""}`}
                    type="button"
                    aria-label="Toggle billing commitment"
                    aria-pressed={annual}
                    onClick={() => setAnnual((value) => !value)}
                  >
                    <span>Pay Monthly<br />Commit annually</span>
                    <span>Pay Annually<br /><b>BEST VALUE</b></span>
                  </button>
                ) : (
                  <div className="smart-crm-toggle-spacer" aria-hidden="true" />
                )}
                {plan.name === "Professional" ? (
                  <>
                    <Link className="plan-button smart-crm-sales" to="/contact">Buy now</Link>
                    <Link className="plan-secondary smart-crm-sales" to="/contact">Talk to Sales ↗</Link>
                  </>
                ) : (
                  <Link className="plan-button smart-crm-sales smart-crm-sales-enterprise" to="/contact">Talk to Sales ↗</Link>
                )}
                <div className="plan-details smart-crm-details">
                  <p className="plan-metric">{plan.credits} ⓘ</p>
                  <p className="details-heading">{plan.includes}</p>
                  <ul className="plan-feature-list">
                    {plan.features.map((feature) => <li key={feature}><strong>{feature}</strong></li>)}
                  </ul>
                </div>
              </article>
            ))}
          </div>
          <p className="tax-note smart-crm-tax">*Price shown in INR and subject to applicable tax.</p>

          <section className="comparison comparison-smart-crm" id="smart-crm-comparison">
            {comparisonSections.map((section) => (
              <div className="comparison-section" key={section.title}>
                <div className="comparison-head">
                  <h2>{section.title}</h2>
                  <div className="sticky-plan-head">
                    {["Professional", "Enterprise"].map((name, index) => (
                      <div key={name}>
                        <b>{name}</b>
                        <strong>{index === 0 ? "₹3,753/mo" : "₹6,250/mo"}</strong>
                        {index === 0
                          ? <Link to="/contact">Buy now</Link>
                          : <Link to="/contact">Talk to Sales ↗</Link>}
                      </div>
                    ))}
                  </div>
                </div>
                <div className="comparison-grid">
                  {section.rows.map(([feature, professional, enterprise]) => (
                    <div className="comparison-row" key={feature}>
                      <div className="feature-name">{feature} <i>ⓘ</i></div>
                      {[professional, enterprise].map((cell, index) => (
                        <div className="feature-cell" key={index}>
                          {cell === "check" ? <Check /> : cell === "-" ? "" : cell}
                        </div>
                      ))}
                    </div>
                  ))}
                </div>
              </div>
            ))}
            <p className="smart-crm-catalog">View the <a href="#">Product &amp; Services Catalog ↗</a> for full technical limits and definitions.</p>
          </section>

          <div className="integration-call smart-crm-help">
            <h3>Need help choosing a plan?</h3>
            <a href="tel:+1008000503669">
              <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M5 4h4l2 5-2.5 1.5a15 15 0 0 0 5 5L15 13l5 2v4a1 1 0 0 1-1 1A16 16 0 0 1 4 5a1 1 0 0 1 1-1Z" /></svg>
              +0 (008) 000-503669
            </a>
          </div>

          <section className="integration-banner">
            <h2>Seamlessly integrate your apps</h2>
            <p>Over 2,000 leading apps and web services available</p>
            <div className="integration-art" aria-hidden="true">
              <span className="integration-logo">Microsoft Teams</span>
              <span className="integration-logo">Zoom</span>
              <span className="integration-logo zapier">Zapier</span>
              <span className="integration-logo">Zendesk</span>
              <span className="integration-logo mailchimp">Mailchimp</span>
            </div>
          </section>

          <section className="faq-section smart-crm-faq">
            <h2>Frequently asked questions</h2>
            {faqs.map((faq, index) => (
              <div className="faq-item" key={faq}>
                <button type="button" onClick={() => setOpenFaq(openFaq === index ? -1 : index)}>
                  <span>{openFaq === index ? "⌄" : "›"}</span>{faq}
                </button>
                {openFaq === index && <p>{faq.replace("?", "")} is available with the selected Smart CRM plan. Contact sales for exact limits and support details.</p>}
              </div>
            ))}
            <div className="faq-contact">
              <h3>Still have questions about how alchemizetechnologies's software can<br className="faq-contact-break" /> help your business?</h3>
              <a href="tel:+1008000503669">
                <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M5 4h4l2 5-2.5 1.5a15 15 0 0 0 5 5L15 13l5 2v4a1 1 0 0 1-1 1A16 16 0 0 1 4 5a1 1 0 0 1 1-1Z" /></svg>
                +0 (008) 000-503669
              </a>
            </div>
          </section>
        </div>
      </main>
    </>
  );
}
