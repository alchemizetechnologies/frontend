import CallOptions from "./CallOptions";
import { useEffect, useRef, useState } from "react";
import { FiBell, FiClock, FiGrid, FiMinus, FiMoreHorizontal, FiPhone, FiZap, FiArrowUpRight, FiChevronDown } from "react-icons/fi";
import "./CallingPanel.css";

const tabs = [["Recents", FiClock], ["Keypad", FiGrid]];

export default function CallingPanel({children, onNavigate}) {
  const [open, setOpen] = useState(false);
  const [tab, setTab] = useState("Keypad");
  const [menu, setMenu] = useState("");
  const [dialerHint, setDialerHint] = useState(false);
  const [devices, setDevices] = useState({});
  const root = useRef(null);
  const trigger = useRef(null);

  useEffect(() => {
    if (!open) return;
    function outside(event) {
      if (!event.target.closest(".call-dialer")) setDialerHint(false);
      if (!root.current?.contains(event.target)) setOpen(false);
      else if (!event.target.closest(".call-options, .call-bar, .audio-devices, .network-test")) setMenu("");
    }
    function escape(event) {
      if (event.key === "Escape") {
        if (dialerHint) { setDialerHint(false); return; }
        if (menu) { setMenu(""); return; }
        setOpen(false);
        trigger.current?.focus();
      }
    }
    document.addEventListener("pointerdown", outside);
    document.addEventListener("keydown", escape);
    return () => {
      document.removeEventListener("pointerdown", outside);
      document.removeEventListener("keydown", escape);
    };
  }, [open, menu, dialerHint]);

  function go(page) {
    setOpen(false);
    onNavigate(page);
  }
  function toggle(name) {
    setMenu(current => current === name ? "" : name);
  }

  return <div className="call-widget" ref={root}>
    <button ref={trigger} className="hs-top-icon" title="Calls" aria-label="Calls" aria-expanded={open}
      onClick={() => {setOpen(!open); setMenu("");}}>{children}</button>
    {open && <section className="call-pop" aria-label="Calling">
      <div className="call-bar">
        <button className="call-provider" aria-expanded={menu === "provider"} onClick={() => toggle("provider")}>
          <FiPhone /> Alchemize <FiChevronDown />
        </button>
        <button aria-label="Call notifications" onClick={() => toggle("alerts")}><FiBell /></button>
        <button aria-label="Call options" aria-expanded={menu === "options"} onClick={() => toggle("options")}><FiMoreHorizontal /></button>
        <button aria-label="Minimize calls" onClick={() => {setOpen(false); trigger.current?.focus();}}><FiMinus /></button>
      </div>
      {menu === "options" ? <CallOptions devices={devices} setDevices={setDevices} onDone={() => setMenu("")}/> :
        menu && <div className="call-menu">{menu === "alerts" ? "No new call notifications" : "Alchemize Technologies calling"}</div>}
      <div className="call-content">
        <div className="call-example" aria-hidden="true">
          <div>Log Call <b>Make a phone call</b></div>
          <article><strong>Jessica Smith</strong><p><FiPhone /> Call +1 (555) 555-5555</p><span>+ Add phone number</span></article>
        </div>
        <h3><FiPhone /> Alchemize calling</h3>
        <p>Make calls directly from your browser, consolidate calling intelligence, and automatically track calls in your Alchemize Smart CRM when you upgrade.</p>
        <button className="call-link" onClick={() => go(tab === "Recents" ? "calls" : "starter")}>
          {tab === "Recents" ? "View call records" : "Learn how to unlock calling"} <FiArrowUpRight />
        </button>
      </div>
      <nav aria-label="Calling tools">
        {tabs.map(([name,Icon]) =>
          <button key={name} aria-pressed={tab === name} onClick={() => {setTab(name); setMenu("");}}><Icon />{name}</button>)}
        <div className="call-dialer" onMouseEnter={() => setDialerHint(true)} onMouseLeave={() => setDialerHint(false)}>
          <button aria-disabled="true" aria-describedby={dialerHint ? "dialer-upgrade" : undefined}
            onFocus={() => setDialerHint(true)} onBlur={() => setDialerHint(false)}
            onClick={() => {setMenu(""); setDialerHint(true);}}>
            <FiZap />Power dialer
          </button>
          {dialerHint && <span id="dialer-upgrade" role="tooltip">
            <u>Unlock</u> the Power Dialer by upgrading to an eligible paid seat
          </span>}
        </div>
      </nav>
    </section>}
  </div>;
}
