import { useState } from "react";
import "./DataIntegration.css";

const HISTORY_KEY = "alchemize.importHistory";
const PRODUCTS_KEY = "hubspotProducts";
const billingFrequencies = ["One-time", "Weekly", "Monthly", "Quarterly", "Annually"];
const productFieldAliases = {
  name: ["name", "productname"],
  sku: ["sku"],
  description: ["description", "productdescription"],
  productType: ["producttype", "type"],
  billingFrequency: ["billingfrequency", "billinginterval", "frequency"],
  unitPrice: ["unitprice", "price"],
  unitCost: ["unitcost", "cost"],
  url: ["url"],
  owner: ["owner"],
};

function loadHistory() {
  try {
    const history = JSON.parse(localStorage.getItem(HISTORY_KEY) || "[]");
    return Array.isArray(history) ? history : [];
  } catch {
    return [];
  }
}

function parseCSV(text) {
  const rows = [];
  let row = [];
  let cell = "";
  let quoted = false;

  for (let index = 0; index < text.length; index += 1) {
    const character = text[index];
    if (character === '"') {
      if (quoted && text[index + 1] === '"') {
        cell += '"';
        index += 1;
      } else {
        quoted = !quoted;
      }
    } else if (!quoted && character === ",") {
      row.push(cell);
      cell = "";
    } else if (!quoted && (character === "\n" || character === "\r")) {
      if (character === "\r" && text[index + 1] === "\n") index += 1;
      row.push(cell);
      if (row.some(value => value.trim())) rows.push(row);
      row = [];
      cell = "";
    } else {
      cell += character;
    }
  }

  if (quoted) throw new Error("CSV contains an unclosed quoted field.");
  row.push(cell);
  if (row.some(value => value.trim())) rows.push(row);
  return rows;
}

function productRecords(rows) {
  if (rows.length < 2) {
    throw new Error("Include a header row and at least one product.");
  }

  const headers = rows[0].map(value => value.trim().toLowerCase().replace(/[^a-z0-9]/g, ""));
  const indexes = Object.fromEntries(
    Object.entries(productFieldAliases).map(([field, aliases]) => [
      field,
      headers.findIndex(header => aliases.includes(header)),
    ]),
  );
  if (indexes.name < 0 || indexes.unitPrice < 0) {
    throw new Error("CSV must include product name and unit price columns.");
  }

  const imported = [];
  rows.slice(1).forEach((values, rowIndex) => {
    if (values.length !== headers.length) {
      throw new Error(`CSV row ${rowIndex + 2} has a different number of columns than the header.`);
    }
    const value = field => indexes[field] < 0 ? "" : values[indexes[field]].trim();
    const name = value("name");
    const unitPrice = Number(value("unitPrice"));
    const unitCost = value("unitCost") ? Number(value("unitCost")) : 0;
    const billingFrequency = value("billingFrequency") || "One-time";

    if (!name) throw new Error(`CSV row ${rowIndex + 2} is missing a product name.`);
    if (!Number.isFinite(unitPrice) || unitPrice < 0) {
      throw new Error(`CSV row ${rowIndex + 2} has an invalid unit price.`);
    }
    if (!Number.isFinite(unitCost) || unitCost < 0) {
      throw new Error(`CSV row ${rowIndex + 2} has an invalid unit cost.`);
    }
    if (!billingFrequencies.includes(billingFrequency)) {
      throw new Error(`CSV row ${rowIndex + 2} has an unsupported billing frequency.`);
    }

    imported.push({
      name,
      sku: value("sku"),
      description: value("description"),
      productType: value("productType"),
      billingFrequency,
      unitPrice,
      unitCost,
      url: value("url"),
      owner: value("owner"),
      image: "",
      active: true,
      margin: unitPrice - unitCost,
      id: crypto.randomUUID?.() || `${Date.now()}-${rowIndex}`,
    });
  });

  if (!imported.length) throw new Error("Include at least one product row in the CSV.");
  return imported;
}

export default function DataIntegration({ onNavigate }) {
  const [tab, setTab] = useState("File imports");
  const [history, setHistory] = useState(loadHistory);
  const [modal, setModal] = useState("");
  const [rows, setRows] = useState([]);
  const [file, setFile] = useState("");
  const [error, setError] = useState("");
  const [notice, setNotice] = useState("");

  const open = name => {
    setModal(name);
    setError("");
    setRows([]);
    setFile("");
  };

  const upload = async event => {
    const selectedFile = event.target.files?.[0];
    if (!selectedFile) return;

    setFile(selectedFile.name);
    setRows([]);
    setError("");
    try {
      if (!/\.csv$/i.test(selectedFile.name)) {
        throw new Error("This import supports CSV files only. Save Excel files as CSV first.");
      }
      const parsed = parseCSV((await selectedFile.text()).replace(/^\uFEFF/, ""));
      if (parsed.some(row => row.length !== parsed[0].length)) {
        throw new Error("CSV rows must have the same number of columns as the header.");
      }
      productRecords(parsed);
      setRows(parsed);
    } catch (uploadError) {
      setError(uploadError instanceof Error ? uploadError.message : "Could not read this CSV file.");
    }
  };

  const save = () => {
    setError("");
    try {
      const imported = productRecords(rows);
      const storedProducts = JSON.parse(localStorage.getItem(PRODUCTS_KEY) || "[]");
      if (!Array.isArray(storedProducts)) {
        throw new Error("Saved subscription products are invalid. Fix the stored product data before importing.");
      }
      localStorage.setItem(PRODUCTS_KEY, JSON.stringify([...imported, ...storedProducts]));
      window.dispatchEvent(new Event("subscription-products-imported"));
    } catch (saveError) {
      setError(saveError instanceof Error ? saveError.message : "Could not import subscription products.");
      return;
    }

    const nextHistory = [{
      name: file,
      count: rows.length - 1,
      date: new Date().toLocaleString(),
      type: "Subscription products",
    }, ...history];
    setHistory(nextHistory);
    setModal("");
    setNotice(`${rows.length - 1} subscription product(s) imported and added to the product form.`);
    try {
      localStorage.setItem(HISTORY_KEY, JSON.stringify(nextHistory));
    } catch {
      setNotice("Products were imported, but import history could not be saved in this browser.");
    }
  };

  const sample = () => {
    const csv = [
      "name,sku,description,productType,billingFrequency,unitPrice,unitCost",
      "Monthly CRM plan,CRM-MONTHLY,Monthly CRM subscription,Digital,Monthly,29.99,10",
      "",
    ].join("\n");
    const url = URL.createObjectURL(new Blob([csv], { type: "text/csv" }));
    const anchor = document.createElement("a");
    anchor.href = url;
    anchor.download = "subscription-products.csv";
    anchor.click();
    URL.revokeObjectURL(url);
  };

  const cards = [
    ["Import subscription products", "Import product records into the Subscription product form.", "Import products", "import"],
    ["Sync from apps", "Keep data synced between your CRM and external apps.", "Connect an app", "apps"],
    ["Transfer your data", "Seamlessly transfer your data using the Smart Transfer tool.", "Transfer data", "transfer"],
    ["Transform your data", "Blend data from siloed sources before syncing to your CRM.", "Upgrade to Data Hub", "upgrade"],
  ];

  return (
    <main className="di-page">
      <h1>Subscription product data integration</h1>
      {notice && <p role="status">{notice}</p>}
      <div className="di-banner">
        <div><strong>Subscription products</strong><p>Import products here to make them available in the subscription product form.</p></div>
        <button onClick={() => open("upgrade")}>Upgrade</button>
      </div>
      <div className="di-grid">
        {cards.map(([title, description, action, key]) => (
          <article key={key}>
            {key === "upgrade" && <span className="di-beta">Beta</span>}
            <div className="di-image" aria-hidden="true" />
            <h3>{title}</h3>
            <p>{description}</p>
            <button onClick={() => open(key)}>{action}</button>
          </article>
        ))}
      </div>
      <div className="di-heading">
        <h2>Monitor your imports &amp; syncs</h2>
        <button onClick={() => open("apps")}>Connected apps</button>
      </div>
      <div className="di-tabs">
        {["File imports", "App syncs", "Data studio syncs"].map(item => (
          <button className={tab === item ? "selected" : ""} key={item} onClick={() => setTab(item)}>{item}</button>
        ))}
      </div>
      {tab === "File imports" ? (
        history.length ? (
          <div className="di-table">
            <table>
              <thead><tr><th>File name</th><th>Records</th><th>Date</th><th>Status</th></tr></thead>
              <tbody>{history.map((item, index) => (
                <tr key={`${item.name}-${item.date}-${index}`}>
                  <td>{item.name}</td><td>{item.count}</td><td>{item.date}</td>
                  <td>{item.type || "Import preview saved locally"}</td>
                </tr>
              ))}</tbody>
            </table>
            <button onClick={() => open("import")}>Import products</button>
          </div>
        ) : (
          <section className="di-empty">
            <div className="di-image" aria-hidden="true" />
            <h2>Get started with your first product import</h2>
            <p>Import a CSV containing product name and unit price. Billing frequency is optional.</p>
            <p><button className="di-link" onClick={sample}>Download a sample file</button> to view the supported columns.</p>
            <button className="di-primary" onClick={() => open("import")}>Import products</button>
          </section>
        )
      ) : (
        <section className="di-empty">
          <h2>No syncs configured</h2>
          <p>Connect a supported app to start syncing data.</p>
          <button onClick={() => open("apps")}>Connect an app</button>
        </section>
      )}
      {modal && (
        <div className="di-overlay" onClick={() => setModal("")}>
          <section className="di-modal" role="dialog" aria-modal="true" onClick={event => event.stopPropagation()}>
            <div className="di-heading">
              <h2>{{
                import: "Import subscription products",
                apps: "Connect an app",
                transfer: "Transfer your data",
                upgrade: "Upgrade to Data Hub",
                guide: "Import set up guide",
              }[modal]}</h2>
              <button aria-label="Close" onClick={() => setModal("")}>×</button>
            </div>
            {modal === "import" ? (
              <>
                <p>CSV requires <code>name</code> and <code>unitPrice</code>. Optional columns: <code>sku</code>, <code>description</code>, <code>productType</code>, <code>billingFrequency</code>, <code>unitCost</code>, <code>url</code>, and <code>owner</code>.</p>
                <input type="file" accept=".csv" onChange={upload} />
                {error && <p role="alert">{error}</p>}
                {rows.length > 0 && (
                  <div className="di-table">
                    <p>{rows.length - 1} product(s) in {file}</p>
                    <table>
                      <thead><tr>{rows[0].map((column, index) => <th key={`${column}-${index}`}>{column}</th>)}</tr></thead>
                      <tbody>{rows.slice(1, 6).map((row, rowIndex) => (
                        <tr key={rowIndex}>{row.map((cell, cellIndex) => <td key={`${rowIndex}-${cellIndex}`}>{cell}</td>)}</tr>
                      ))}</tbody>
                    </table>
                  </div>
                )}
                <button className="di-primary" disabled={!rows.length} onClick={save}>Import products</button>
              </>
            ) : modal === "apps" ? (
              <>
                <p>App authorization and synchronization require backend integration.</p>
                {["Google Calendar", "Outlook", "Microsoft Teams", "Gmail"].map(app => <p key={app}>{app}</p>)}
                {onNavigate && <button onClick={() => onNavigate("calendar preferences")}>Open settings</button>}
              </>
            ) : (
              <p>This feature requires an active backend integration and account entitlement.</p>
            )}
            <button onClick={() => setModal("")}>Close</button>
          </section>
        </div>
      )}
    </main>
  );
}
