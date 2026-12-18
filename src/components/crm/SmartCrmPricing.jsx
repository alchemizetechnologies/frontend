import { plans, comparisonSections } from "./smartCrmPlans";
import "./SmartCrmPricing.css";

import { ProductFooter, SalesHelp } from "./ProductPricing";

function featureValue(value) {
  if (value === "check") return <span className="pp-check" aria-label="Included">✓</span>;
  if (value === "-") return <span aria-label="Not included">—</span>;
  return value ?? "Not specified";
}

export default function SmartCrmPricing({ annual, price, setBilling, buy, sales }) {
  return (
    <section className="pf-crm" aria-labelledby="crm-pricing-title">
      <h1 id="crm-pricing-title">
        <svg aria-hidden="true" width="34" height="34" viewBox="0 0 34 34">
          <path d="M17 2.5a14.5 14.5 0 1 1-11 5" stroke="#ff5200" strokeWidth="3" strokeLinecap="round" fill="none"/>
          <circle cx="6" cy="7.5" r="4" fill="#ff5200"/>
        </svg>
        Smart CRM
      </h1>
      <p>Customer relationship management tools that make it easy to unify your customer data, teams, and tech stacks.</p>
      <div className="pf-crm-plans">
        {plans.map(plan => (
          <article key={plan.name}>
            <h2>{plan.name}</h2>
            <p>{plan.description}</p>
            <div aria-live="polite" className="pf-crm-price">
              Starts at
              <div>{plan.billingToggle ? "₹" + price.toLocaleString("en-IN") : plan.price}<span>/mo/seat</span></div>
              {annual && plan.oldPrice && <del>{plan.oldPrice}</del>}
            </div>
            <div className="pf-crm-choice">
              {plan.billingToggle && (
                <div role="group" aria-label="Professional billing">
                  <button aria-pressed={!annual} onClick={() => setBilling("monthly")}>
                    Pay Monthly<span>Commit annually</span>
                  </button>
                  <button aria-pressed={annual} onClick={() => setBilling("annual")}>
                    Pay Annually<strong>BEST VALUE</strong>
                  </button>
                </div>
              )}
            </div>
            <div className="pf-crm-buttons">
              {plan.billingToggle && <button onClick={buy}>Buy now</button>}
              <button onClick={sales}>Talk to Sales</button>
            </div>
            <div className="pf-crm-features">
              <p><b>{plan.credits}</b></p>
              <strong>{plan.includes}</strong>
              <ul>{plan.features.map(feature => <li key={feature}>{feature}</li>)}</ul>
            </div>
          </article>
        ))}
      </div>
      <p className="pp-tax">*Price shown in INR and subject to applicable tax.</p>
      <SalesHelp>Need help choosing a plan?</SalesHelp>
      {comparisonSections.map(({title, rows}) => (
        <section key={title} className="pp-comparison">
          <h2>{title}</h2>
          <div tabIndex={0} role="region" aria-label={title}>
            <table>
              <thead><tr>
                <th scope="col">Feature</th>
                <th scope="col">Professional<small>₹{price.toLocaleString("en-IN")}/mo</small>
                  <button className="pc-primary" onClick={buy}>Buy now</button></th>
                <th scope="col">Enterprise<small>₹6,250/mo</small>
                  <button className="pc-secondary" onClick={sales}>Talk to Sales</button></th>
              </tr></thead>
              <tbody>{rows.map(([label, pro, enterprise]) => (
                <tr key={label}><th scope="row">{label}</th>
                  <td>{featureValue(pro)}</td><td>{featureValue(enterprise)}</td></tr>
              ))}</tbody>
            </table>
          </div>
        </section>
      ))}
      <ProductFooter crm/>
    </section>
  );
}
