import { useEffect, useRef, useState } from "react";
import "./QuickCreate.css";

const actions = {Contact:"contacts", Company:"companies", Deal:"deals", Ticket:"tickets", Task:"tasks"};

export default function QuickCreate({children, onCreate}) {
  const [open, setOpen] = useState(false);
  const root = useRef(null);
  const trigger = useRef(null);
  useEffect(() => {
    if (!open) return;
    function closeOutside(event) {
      if (!root.current?.contains(event.target)) setOpen(false);
    }
    document.addEventListener("pointerdown", closeOutside);
    document.addEventListener("focusin", closeOutside);
    return () => {
      document.removeEventListener("pointerdown", closeOutside);
      document.removeEventListener("focusin", closeOutside);
    };
  }, [open]);

  function handleKey(event) {
    if (event.key === "Escape") {
      setOpen(false);
      trigger.current.focus();
    }
    if (event.key === "ArrowDown" || event.key === "ArrowUp") {
      event.preventDefault();
      const buttons = Array.from(root.current.querySelectorAll(".quick-menu button"));
      const index = buttons.indexOf(event.target);
      const next = event.key === "ArrowDown" ? index+1 : index <= 0 ? buttons.length-1 : index-1;
      buttons[next % buttons.length]?.focus();
    }
  }
  return <div className="quick-create" ref={root} onKeyDown={handleKey}>
    <button className="hs-top-icon" title="Create" aria-label="Create" aria-expanded={open}
      ref={trigger} onClick={() => setOpen(!open)}>{children}</button>
    {open && <div className="quick-menu" role="group" aria-label="Create record">
      {Object.entries(actions).map(([label,page]) =>
        <button key={label} onClick={() => {setOpen(false); onCreate(page);}}>{label}</button>
      )}
    </div>}
  </div>;
}
