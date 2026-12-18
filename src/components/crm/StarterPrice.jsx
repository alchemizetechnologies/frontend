export default function StarterPrice({annual, price, setBilling, bestValue}) {
  return <>
          <div className="pf-billing">
            <button role="switch" aria-label="Annual billing" aria-checked={annual}
              onClick={() => setBilling(annual ? "monthly" : "annual")} />
            Billed {annual ? "annually" : "monthly"}
            {annual && bestValue && <strong>Best value</strong>}
            {annual && <b>Limited-time offer · 65% off</b>}
          </div>
          <div className="pf-price" aria-live="polite">Starts at
            <div>₹{price.toLocaleString("en-IN")} <span>/seat/mo</span></div>
            {annual && <del>₹1,670/mo/seat</del>}
          </div>
  </>
}
