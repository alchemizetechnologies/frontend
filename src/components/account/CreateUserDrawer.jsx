import { useEffect, useRef, useState } from "react";
import { read, sample } from "../developer/teamPreview";
import "./CreateUserDrawer.css";

const validEmail = /^[^\s@,;]+@[^\s@,;]+\.[^\s@,;]+$/;

export default function CreateUserDrawer({ onClose, onClassic, onUpgrade }) {
  const dialog = useRef(null);
  const file = useRef(null);
  const [addresses, setAddresses] = useState("");
  const [seat, setSeat] = useState("");
  const [access, setAccess] = useState("");
  const [invite, setInvite] = useState(true);
  const [message, setMessage] = useState("");
  const [help, setHelp] = useState(false);
  const users = read("alchemize-users-preview", sample);
  const capacity = read("alchemize-seat-preview", 2);
  const active = users.filter(user => user.status !== "Deactivated");
  const used = active.filter(user => user.seat === "Core").length;
  const emails = [...new Set(addresses.toLowerCase().split(/[,;\s]+/).filter(Boolean))];
  const duplicate = emails.find(email => users.some(user => user.email.toLowerCase() === email));
  const error = duplicate ? duplicate + " already exists."
    : seat === "Core" && used + emails.length > capacity ? "Not enough Core seats available." : "";
  const ready = seat && emails.length && emails.every(email => validEmail.test(email)) && !error;

  useEffect(() => {
    const panel = dialog.current;
    panel.showModal();
    panel.querySelector("input[type=text]").focus();
    return () => panel.close();
  }, []);

  async function importCsv(event) {
    const csv = event.target.files[0];
    if (!csv) return;
    event.target.value = "";
    try {
      const values = (await csv.text()).split(/[,;\r\n]/).map(cell => cell.trim().replace(/^"|"$/g, ""));
      const found = values.filter(value => validEmail.test(value));
      if (!found.length) return setMessage("No email addresses found in this file.");
      setAddresses(current => [current, ...found].filter(Boolean).join(", "));
      setMessage("");
    } catch {
      setMessage("Could not read the CSV file.");
    }
  }

  function submit(event) {
    event.preventDefault();
    if (!ready) return;
    const added = emails.map(email => ({
      id: crypto.randomUUID(), email, name: email.split("@")[0], seat,
      access: access || "Standard user", team: "--", status: "Pending",
      inviteRequested: invite, last: "--", created: new Date().toLocaleDateString()
    }));
    try {
      localStorage.setItem("alchemize-users-preview", JSON.stringify([...users, ...added]));
    } catch {
      setMessage("Unable to save users in this browser.");
      return;
    }
    window.dispatchEvent(new Event("team-preview-added"));
    setAddresses("");
    setMessage("Saved to Users & Teams under Pending. No email was sent.");
  }

  return <dialog ref={dialog} className="create-user" aria-labelledby="create-title" onCancel={onClose}
    onClick={event => { if (event.target === dialog.current) onClose(); }}>
    <form onSubmit={submit}>
      <header><h2 id="create-title">Create a new user</h2>
        <button type="button" aria-label="Close" onClick={onClose}>×</button>
      </header>
      <div className="cu-scroll">
        <div className="cu-tools">
          <button type="button" onClick={onClassic}>Use the classic user creation wizard ↗</button>
          <select aria-label="Clone an existing user" value="" onChange={event => {
            const source = active.find(user => String(user.id) === event.target.value);
            if (source) { setSeat(source.seat); setAccess(source.access); }
          }}>
            <option value="" disabled>Clone an existing user</option>
            {active.map(user => <option key={user.id} value={user.id}>{user.email}</option>)}
          </select>
        </div>
        <label htmlFor="cu-email">Email address *</label>
        <p>Add an email address(es) or import a .csv file <button type="button" onClick={() => file.current.click()}>here ↗</button>.</p>
        <input hidden ref={file} type="file" accept=".csv,text/csv" onChange={importCsv}/>
        <input id="cu-email" type="text" inputMode="email" required placeholder="Add email address" value={addresses}
          onChange={event => { setAddresses(event.target.value); setMessage(""); }}/>
        <label htmlFor="cu-seat">Seat *</label>
        <p>Choose a seat to give access to Alchemize features. <button type="button" aria-expanded={help} onClick={() => setHelp(!help)}>Learn more</button>.</p>
        {help && <p>Core seats count toward your plan limit. Developer seats are for development tools.</p>}
        <select id="cu-seat" required value={seat} onChange={event => setSeat(event.target.value)}>
          <option value="" disabled>Choose a seat</option><option>Core</option><option>Developer</option>
        </select>
        <label htmlFor="cu-access">Permissions</label>
        <p>Default seat permissions will be applied if no selection is made.</p>
        <select id="cu-access" value={access} onChange={event => setAccess(event.target.value)}>
          <option value="">Default Permissions</option><option>Standard user</option><option>Super Admin</option>
        </select>
        <strong>Invite</strong>
        <label className="cu-check"><input type="checkbox" checked={invite} onChange={event => setInvite(event.target.checked)}/>Send an email invite to this user.</label>
        <small>Local preview only. No emails will be sent.</small>
      </div>
      <div className="cu-plan">
        <strong>You’ve invited {used} out of {capacity} users.</strong>
        <div role="status">{error || message || "Invite more users with Starter Customer Platform."}</div>
        <button type="button" onClick={onUpgrade}>Upgrade</button>
      </div>
      <footer><button type="button" onClick={onClose}>Cancel</button>
        <button type="submit" disabled={!ready}>Add users</button>
      </footer>
    </form>
  </dialog>;
}
