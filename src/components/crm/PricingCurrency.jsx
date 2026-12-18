import { useRef, useState } from "react";
import { currencies } from "./usePricingCurrency";

export default function PricingCurrency({code, select}) {
  const [open, setOpen] = useState(false);
  const [query, setQuery] = useState("");
  const trigger = useRef(null);
  const label = key => key + " (" + currencies[key][0] + ")";
  const matches = Object.keys(currencies).filter(key => label(key).toLowerCase().includes(query.trim().toLowerCase()));
  function close() {
    setOpen(false);
    trigger.current.focus();
  }
  return <div className="pf-currency" onBlur={event => {
    if (!event.currentTarget.contains(event.relatedTarget)) setOpen(false);
  }} onKeyDown={event => {
    if (event.key === "Escape") close();
    if (!open || !["ArrowDown","ArrowUp"].includes(event.key)) return;
    event.preventDefault();
    const items = [...event.currentTarget.querySelectorAll("input, [aria-pressed]")];
    const index = items.indexOf(event.target);
    items[(index + (event.key === "ArrowDown" ? 1 : -1) + items.length) % items.length].focus();
  }}>
    <button ref={trigger} aria-label={"Pricing currency " + code} aria-expanded={open}
      onClick={() => {setQuery("");setOpen(!open);}}>{label(code)} ▾</button>
    {open && <div className="pf-currency-menu">
      <input autoFocus placeholder="Search" type="search" aria-label="Search currencies" value={query}
        onChange={event => setQuery(event.target.value)}
        onKeyDown={event => {if (event.key === "Enter" && matches.length) {select(matches[0]); close();}}}/>
      <div>{matches.map(key => <button key={key} aria-pressed={key === code}
        onClick={() => {select(key);close();}}>{label(key)}</button>)}
        {!matches.length && <p>No currencies found</p>}
      </div>
    </div>}
  </div>;
}
