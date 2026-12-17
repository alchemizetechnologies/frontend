import {useState,useRef} from 'react';
import './MarketplaceTemplates.css';
import { themes, modules, industries, collections } from "./templateCatalog";
import TemplateDownload from "./TemplateDownload";

const picks = {
  [industries[0]]: ["StudioCanvas", "Interactive", "Infinity"],
  [industries[1]]: ["Focus", "Quest", "Accelerator"],
  [industries[2]]: ["Outlet", "Thrifty", "GrowFast Free"],
  [industries[3]]: ["Interactive", "Atlas Free", "Academia"],
  [industries[4]]: ["Redwood Apex", "Focus", "Business Consult | Easy & Free DIY"],
  [collections[0][0]]: ["Atomic Lite", "Quest", "Atlas Free"],
  [collections[1][0]]: ["Focus", "Sprocket Rocket Free", "Accelerator"],
  "Featured themes": ["Focus", "Redwood Apex", "Atlas Free", "Thrifty", "Interactive", "Outlet"],
};

function Illustration({variant = 0}) {
  return <div className={'mt-art mt-art-' + variant % 3} aria-hidden="true">
    <div><i/><i/><i/><span/><b/><em/></div>
  </div>;
}

function Benefits({title, items, action, onClick}) {
  return <section className="mt-section">
    <h2>{title}</h2>
    <div className="mt-pair">{items.map(([name, text], index) =>
      <article key={name}><Illustration variant={index + 1}/><h3>{name}</h3><p>{text}</p></article>
    )}</div>
    <button className="mt-primary" onClick={onClick}>{action}</button>
  </section>;
}

export default function MarketplaceTemplates({query = "", onQueryChange, initialView = "Home"}) {
  const [view, setView] = useState(initialView);
  const [search, setSearch] = useState("");
  const [sort, setSort] = useState("popular");
  const [size, setSize] = useState(24);
  const [page, setPage] = useState(1);
  const [detail, setDetail] = useState(null);
  const [saved, setSaved] = useState(() => {
    try { return JSON.parse(localStorage.getItem("alchemize-themes") || "[]"); }
    catch { return []; }
  });
  const dialog = useRef(null);
  const root = useRef(null);
  const value = onQueryChange ? query : search || query;
  const term = value.trim().toLowerCase();
  const listing = term && view !== "Modules" ? "Themes" : view;
  const matches = item => item.join(" ").toLowerCase().includes(term);
  const results = themes.filter(item => matches(item) && (!picks[listing] || picks[listing].includes(item[0])))
    .sort((a,b) => sort === "rating" ? b[2]-a[2] : sort === "name" ? a[0].localeCompare(b[0]) : b[4]-a[4]);
  const pages = Math.max(1, Math.ceil(results.length / size));
  const current = Math.min(page, pages);
  const start = (current-1)*size;
  const shown = results.slice(start, start+size);

  function changeSearch(text) {
    (onQueryChange || setSearch)(text);
    setPage(1);
  }
  function go(next) {
    setView(next);
    changeSearch("");
    root.current.scrollIntoView({block:"start"});
  }
  function open(item, preview = false) {
    setDetail({item, preview});
    dialog.current.showModal();
  }
  function save(name) {
    const next = saved.includes(name) ? saved.filter(x => x !== name) : [...saved, name];
    setSaved(next);
    try { localStorage.setItem("alchemize-themes", JSON.stringify(next)); }
    catch { /* Keep session saves when storage is disabled. */ }
  }

  const collectionCards = <section className="mt-section">
    <div className="mt-heading">
      <div><h2>Browse Theme Collections</h2><p>Curated categories that make it simpler to discover remarkable themes.</p></div>
      {listing !== "Collections" && <button onClick={() => go("Collections")}>View all collections</button>}
    </div>
    <div className="mt-grid">{collections.map(([name,text],i) =>
      <button className="mt-collection" key={name} onClick={() => go(name)}>
        <Illustration variant={i}/><small>Collection</small><h3>{name}</h3><p>{text}</p>
      </button>
    )}</div>
  </section>;

  return <div className="mt-root" ref={root}>
    <div className="mt-breadcrumb"><button onClick={() => go("Home")}>Template Marketplace</button>{listing !== "Home" && " / " + listing}</div>
    <header className="mt-hero">
      <h1>alchemizretechnologies Template Marketplace</h1>
      <p>Find everything your website needs</p>
      <form onSubmit={event => {event.preventDefault(); setView(listing === "Modules" ? "Modules" : "Themes"); setPage(1);}}>
        <input type="search" aria-label="Search templates" placeholder="Search templates" value={value} onChange={event => changeSearch(event.target.value)}/>
        <button type="submit" className="mt-primary">Search</button>
      </form>
      <nav>{["Themes","Modules"].map(name => <button key={name} className={listing === name ? "mt-active" : ""} onClick={() => go(name)}>{name}</button>)}</nav>
    </header>
    {listing === "Home" ? <>
      <section className="mt-intro">
        <h2>Powerful designs that bring your vision to life</h2>
        <p>Discover quality layouts packed with built-in features.</p>
      </section>
      <section className="mt-feature">
        <div><h2>Discover some of our favorite themes</h2>
          <p>Exploring featured themes just got a lot easier! Check out our new collection page to learn more.</p>
          <button className="mt-primary" onClick={() => go("Featured themes")}>Explore featured themes</button>
        </div>
        <Illustration/>
      </section>
      <Benefits title="Ready to use website themes" action="Explore all website themes" onClick={() => go("Themes")} items={[
        ["Simple to use, no coding required","Choose from a variety of themes, crafted to help you create a modern website with ease."],
        ["Focus on what matters most","Leave the heavy lifting to us. Delight customers with engaging websites optimized for quality and search."],
      ]}/>
      <section className="mt-section"><h2>Browse Themes By Industry</h2>
        <div className="mt-industries">{industries.map((name,i) =>
          <button key={name} onClick={() => go(name)}><Illustration variant={i}/>{name}</button>
        )}</div>
      </section>
      {collectionCards}
      <Benefits title="Enhance further with modules" action="Explore all website modules" onClick={() => go("Modules")} items={[
        ["Customize your website","Unlock the full potential of your website by adding tailored functionality with modules."],
        ["Stand out from the rest","Use modules to elevate your website, making each page and experience unique."],
      ]}/>
      <section className="mt-provider">
        <h2>Build for the Template Marketplace</h2>
        <p>Join a growing community of creators and reach thousands of alchemizretechnologies customers.</p>
        <a href="/developer?page=marketplace-partner">Become a provider</a>
      </section>
    </> : listing === "Collections" ? collectionCards : listing === "Modules" ?
      <section className="mt-section"><h2>Website Modules</h2><p>Explore sample modules for your website.</p>
        <div className="mt-grid">{modules.filter(matches).map(([name,text],i) =>
          <article className="mt-card" key={name}><Illustration variant={i}/><div className="mt-card-body"><h3>{name}</h3><p>{text}</p><TemplateDownload category="Modules" name={name}/></div></article>
        )}</div>
        {!modules.some(matches) && <p>No matching modules found.</p>}
      </section> : <>
      <section className="mt-section">
        <h2>{listing === "Themes" ? "The Best Website Themes and Templates" : listing}</h2>
        <div className="mt-heading">
          <span>{shown.length ? start+1 : 0}–{start+shown.length} of {results.length} results</span>
          <label>Sort <select value={sort} onChange={event => {setSort(event.target.value); setPage(1);}}>
            <option value="popular">Most popular</option><option value="rating">Highest rated</option><option value="name">Name A–Z</option>
          </select></label>
        </div>
        <div className="mt-grid">{shown.map(item =>
          <article key={item[0]} className="mt-card">
            <Illustration variant={themes.indexOf(item)}/>
            <div className="mt-card-body"><h3>{item[0]}</h3><p>By {item[1]}</p>
              <ul>{item[5].split("|").map(feature => <li key={feature}>{feature}</li>)}</ul>
              <b>Free · {item[2] ? "★ " + item[2] + "/5 (" + item[3] + ")" : "Not yet rated"}</b>
              <span>{item[4].toLocaleString()}+ installs</span>
              <div className="mt-actions"><button onClick={() => open(item)}>View Details</button><button onClick={() => open(item,true)}>Preview</button></div><TemplateDownload category="Themes" name={item[0]}/>
            </div>
          </article>
        )}</div>
        {!shown.length && <p>No matching themes found.</p>}
        <div className="mt-pagination">
          <button disabled={current === 1} onClick={() => setPage(current-1)}>Prev</button>
          {Array.from({length:pages},(_,i) => <button key={i} className={current === i+1 ? "mt-primary" : ""} onClick={() => setPage(i+1)}>{i+1}</button>)}
          <button disabled={current === pages} onClick={() => setPage(current+1)}>Next</button>
          <select aria-label="Themes per page" value={size} onChange={event => {setSize(Number(event.target.value)); setPage(1);}}>
            {[6,12,24].map(n => <option key={n}>{n}</option>)}
          </select>
        </div>
      </section>
      {collectionCards}
    </>}
    <dialog className="mt-dialog" ref={dialog} aria-label="Theme details">
      <button className="mt-close" aria-label="Close" onClick={() => dialog.current.close()}>×</button>
      {detail && <>
        <h2>{detail.item[0]}</h2><p>By {detail.item[1]}</p>
        {detail.preview && <><Illustration variant={themes.indexOf(detail.item)}/><small>Illustrative layout preview</small></>}
        <ul>{detail.item[5].split("|").map(feature => <li key={feature}>{feature}</li>)}</ul>
        <button className="mt-primary" onClick={() => save(detail.item[0])}>{saved.includes(detail.item[0]) ? "Remove from saved themes" : "Save theme"}</button>
        <TemplateDownload category="Themes" name={detail.item[0]}/>
      </>}
    </dialog>
  </div>;
}
