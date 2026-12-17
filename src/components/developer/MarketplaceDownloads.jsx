import { useParams } from "react-router-dom";
import { authRequest } from "../auth/authApi";
import TemplateDownload from "./TemplateDownload";
import { useState, useEffect } from "react";
import { FiArrowLeft } from "react-icons/fi";
import MarketplaceTemplates from "./MarketplaceTemplates";
import "./MarketplaceDownloads.css";

function Documents() {
  return (
    <svg className="downloads-art" viewBox="0 0 180 180" aria-hidden="true">
      <path fill="#f0f4f9" d="M7 130 84 86q7-4 14 0l75 42q8 5 0 10l-84 40q-8 4-16 0L7 140q-9-5 0-10Z"/>
      <g strokeWidth="5" strokeLinejoin="round" strokeLinecap="round" fill="white">
        <path stroke="#cbd7e7" d="M10 95 93 47q9-5 18 0l58 34q10 6 0 12l-83 50q-8 5-17 0L10 109q-10-7 0-14Z"/>
        <path stroke="#edf2f8" d="m33 103 43 25m-32-32 43 25m-30-32 43 25"/>
        <path stroke="#cbd7e7" d="M10 57 102 5q8-5 17 0l50 29q4 2 4 7v26l-86 48q-8 5-17 0L10 70q-9-6 0-13Z"/>
        <path stroke="#d4deec" strokeWidth="2" d="m171 37-24 15 25 14"/>
        <path stroke="#e4eaf3" strokeWidth="4" d="m34 64 58 33M46 57l58 33M58 50l58 33M70 43l58 33"/>
        <path stroke="#d9e2ef" strokeWidth="3" d="M97 25q6-4 17-3l-15 4 22 1-12 5 17 2-8 3 12 7"/>
      </g>
    </svg>
  );
}

function DownloadList({category, browse}) {
  const {accountNumber} = useParams();
  const workspace = accountNumber || "personal";
  const [records, setRecords] = useState(null);
  const [retry, setRetry] = useState(0);
  useEffect(() => {
    let active = true;
    authRequest("/marketplace-downloads?workspace=" + encodeURIComponent(workspace), { method: "GET" })
      .then(data => { if (active) setRecords(data.downloads); })
      .catch(() => { if (active) setRecords(false); });
    return () => {active = false;};
  }, [workspace, retry]);

  if (records === null) return <p role="status">Loading downloads...</p>;
  if (records === false) return <section className="downloads-empty">
    <p role="alert">Unable to load your downloads.</p>
    <button onClick={() => { setRecords(null); setRetry(value => value + 1); }}>Retry</button>
    <button onClick={browse}>Go to Template Marketplace</button>
  </section>;
  const items = records.filter(item => item.category === category);
  return <section className="downloads-empty">
    {items.length ? <ul className="downloads-list">{items.map(item =>
      <li key={item.name}>
        <div><strong>{item.name}</strong><small>HTML sample ? {new Date(item.downloaded_at).toLocaleString()}</small></div>
        <TemplateDownload category={category} name={item.name} onSaved={updated =>
          setRecords(list => [updated,...list.filter(row => row.category !== category || row.name !== updated.name)])}/>
      </li>
    )}</ul> : <>
      <Documents />
      <p aria-live="polite">Visit the Template Marketplace to download your first {category === "Themes" ? "theme" : "module"}.</p>
    </>}
    <button onClick={browse}>Go to Template Marketplace</button>
  </section>;
}

export default function MarketplaceDownloads({ category: selected, onCategoryChange }) {
  const [localCategory, setLocalCategory] = useState("Themes");
  const category = selected ?? localCategory;
  const setCategory = onCategoryChange ?? setLocalCategory;
  const [browsing, setBrowsing] = useState(false);
  if (browsing) return (
    <div className="downloads-catalog">
      <button className="downloads-back" onClick={() => setBrowsing(false)}>
        <FiArrowLeft /> Marketplace Downloads
      </button>
      <MarketplaceTemplates initialView={category} />
    </div>
  );
  return (
    <main className="downloads-main">
      <h1>Marketplace Downloads</h1>
      <nav aria-label="Download categories">
        {["Themes", "Modules"].map(name =>
          <button key={name} aria-pressed={name === category} onClick={() => setCategory(name)}>
            {name}
          </button>
        )}
      </nav>
      <DownloadList category={category} browse={() => setBrowsing(true)} />
    </main>
  );
}
