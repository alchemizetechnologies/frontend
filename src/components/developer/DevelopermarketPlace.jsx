import CreateApp from "./CreateApp";
import GettingStartedThemes from "./GettingStartedThemes";
import { useEffect, useState, useRef } from 'react';
import { createPortal } from 'react-dom';
import './DeveloperAppsMenu.css';
import './DeveloperMarketPlace.css';

const guides = [
  {
    "id": "integration",
    "group": 0,
    "title": "Building an App Integration",
    "summary": "Connect your application to a CRM using authorized APIs and reusable extensions.",
    "intro": "Build an integration around a clear customer problem, a documented API contract and a reliable authorization flow.",
    "sections": [
      [
        "Plan the integration",
        "Identify which records your app needs and whether it reads or writes them. Define a minimal set of permissions, record mappings and expected error responses."
      ],
      [
        "Implement secure authorization",
        "Use OAuth authorization code flow with PKCE where supported. Validate state, exchange codes on the backend, encrypt tokens at rest and isolate credentials per tenant."
      ],
      [
        "Prepare for distribution",
        "Test installation, refresh, revocation and uninstall. Use idempotent webhook processing, retry transient failures and provide a clear setup guide."
      ]
    ],
    "code": "const integration = {\n  name: \"Contact sync\",\n  scopes: [\"contacts:read\"],\n  webhookEvents: [\"contact.updated\"]\n};\n// Example manifest for your own platform.",
    "task": "Build a read-only contact sync prototype and test access denial."
  },
  {
    "id": "partner",
    "group": 0,
    "title": "Become a Partner",
    "summary": "Prepare your product, support process and business profile for a partner ecosystem.",
    "intro": "A partner program can connect independent developers with customers, implementation teams and other product builders. The following is a proposed readiness guide, not an active certification program.",
    "sections": [
      [
        "Define your value proposition",
        "Describe the customer problem, target audience and measurable outcomes. Prepare a short product demonstration and a clear explanation of prerequisites."
      ],
      [
        "Prepare a review package",
        "Document privacy practices, data retention, permissions, security testing and support contacts. Make pricing and installation requirements transparent."
      ],
      [
        "Plan ongoing support",
        "Assign ownership for incident response, version upgrades and customer onboarding. Set expectations for response times and communicate breaking changes in advance."
      ]
    ],
    "code": "{\n  \"productName\": \"Contact Sync\",\n  \"supportContact\": \"support@example.com\",\n  \"reviewStatus\": \"draft\",\n  \"securityReviewComplete\": false\n}",
    "task": "Create a partner readiness checklist and assign an owner to each item."
  },
  {
    "id": "themes",
    "group": 1,
    "title": "Building Themes & Templates",
    "summary": "Create reusable website themes, page layouts and configurable content modules.",
    "intro": "A theme packages visual rules and reusable components so website editors can create consistent pages without editing source code.",
    "sections": [
      [
        "Define design tokens",
        "Use CSS custom properties for typography, spacing, colors and borders. Provide accessible defaults and test contrast in all supported variants."
      ],
      [
        "Create reusable templates",
        "Build React layouts with configurable sections and sensible defaults. Separate content data from rendering and validate module properties."
      ],
      [
        "Package and test",
        "Include installation instructions, sample content and a versioned manifest. Test mobile layouts, keyboard navigation and performance before distributing the theme."
      ]
    ],
    "code": "export default function Hero({ title, description }) {\n  return (\n    <section className=\"theme-hero\">\n      <h1>{title}</h1>\n      <p>{description}</p>\n    </section>\n  );\n}",
    "task": "Build a configurable hero module and test it at three viewport widths."
  },
  {
    "id": "why",
    "group": 2,
    "title": "Why Build for the Marketplace",
    "summary": "Explore distribution opportunities, customer discovery and sustainable product growth.",
    "intro": "A marketplace helps customers discover compatible products and gives builders a structured way to distribute integrations and themes. This guide describes an independent marketplace strategy.",
    "sections": [
      [
        "Find an underserved need",
        "Interview potential customers and examine recurring manual tasks. Choose a narrowly scoped problem and validate demand before investing in a large feature set."
      ],
      [
        "Design a trustworthy listing",
        "Explain what the product does, which permissions it requires, how it is priced and where users can get help. Use accurate screenshots and avoid unsupported claims."
      ],
      [
        "Measure and improve",
        "Track installation completion, active usage and support requests with privacy-conscious analytics. Prioritize improvements that reduce friction and improve customer outcomes."
      ]
    ],
    "code": "const metrics = {\n  listingViews: 0,\n  completedInstalls: 0,\n  activeAccounts: 0\n};\nconst conversion = metrics.listingViews\n  ? metrics.completedInstalls / metrics.listingViews\n  : 0;",
    "task": "Draft a marketplace listing and define three measurable success criteria."
  }
];
const categories=["Publish Apps","Publish CMS Themes","Marketplace opportunities"];
function MenuItems({onSelect}) {return categories.map((name,i)=><section className="amarket-menu-column" key={name}>{i!==2&&<h3>{name}</h3>}{guides.filter(g=>g.group===i).map(g=><div className="amarket-menu-item" key={g.id}><button type="button" onClick={()=>onSelect(g.id)}>{g.title}</button><p>{g.summary}</p></div>)}</section>)}
export default function DeveloperMarketplace({onClose}) {
 const [selected,setSelected]=useState(null),[query,setQuery]=useState(''),[copied,setCopied]=useState(false),[feedback,setFeedback]=useState(null),[checked,setChecked]=useState(false),[menu,setMenu]=useState(false);const article=useRef(null);
 const guide=guides.find(g=>g.id===selected);
 function select(id){setSelected(id);setMenu(false);setCopied(false);setFeedback(null);setChecked(false);setQuery('');}
 useEffect(()=>{article.current?.scrollTo(0,0)},[selected]);
 useEffect(()=>{const handle=e=>{if(e.key==='Escape'){if(menu)setMenu(false);else if(selected)setSelected(null);else onClose?.()}};window.addEventListener('keydown',handle);return()=>window.removeEventListener('keydown',handle)},[selected,menu,onClose]);
 const index=guides.findIndex(g=>g.id===selected);
 if(!guide)return <><button type="button" className="amarket-backdrop dam-backdrop" aria-label="Close Marketplace menu" onClick={onClose}/><div className="amarket-dropdown dam-menu"><div className="amarket-art" aria-hidden="true"><svg viewBox="0 0 280 270"><path fill="#47082d" d="M0 28 78 3Q96 -4 112 12L267 143Q287 160 273 186L229 270H0Z"/><g stroke="#092e32" strokeWidth="2.5" strokeLinejoin="round"><circle cx="198" cy="59" r="32" fill="#fff8ed" stroke="#ff4800" strokeWidth="5"/><circle cx="198" cy="59" r="28" fill="#fff8ed"/><path d="M188 52l10 7 18-14" fill="none"/><path d="M62 134v-19a24 24 0 0 1 48 0v19" fill="none" stroke="#fff8ed" strokeWidth="6"/><rect x="59" y="124" width="17" height="30" rx="8" fill="#ff4800"/><rect x="96" y="124" width="17" height="30" rx="8" fill="#ff4800"/><path d="M71 151q0 16 20 17" fill="none" stroke="#ff4800"/><rect x="114" y="70" width="18" height="27" fill="#fff8ed"/><rect x="137" y="84" width="18" height="27" fill="#fff8ed"/><path d="M118 78h10m-10 5h8m23 9h-9m0 5h9"/><path d="M146 138h55l7 46h-70z" fill="#fff8ed"/><path d="M151 144h45l5 33h-55z" fill="#b6cbbb"/><circle cx="173" cy="158" r="10" fill="#fff8ed"/><path d="M170 163l5-9 5 9" fill="none"/><path d="M137 184h72l8 7h-91z" fill="#fff8ed"/><path d="M48 186h174l16 16H36zM44 202h185l18 29H30z" fill="#fff8ed"/><path d="M52 204l-12 27m181-27 12 27M111 211h64l4 10h-72z" fill="none"/></g></svg></div><MenuItems onSelect={select}/></div></>;
 if(selected==='integration')return <CreateApp onBack={()=>setSelected(null)}/>;
 if(selected==='themes')return createPortal(<div style={{position:'fixed',inset:0,zIndex:99999,background:'white'}}><GettingStartedThemes onBack={()=>setSelected(null)}/></div>,document.body);
 return createPortal(<div className="amarket-doc" role="dialog" aria-modal="true" aria-label={guide.title}><header className="amarket-header"><button onClick={onClose}>← Back to developer page</button><strong>Alchemize <span>Developer Docs</span></strong><button aria-expanded={menu} onClick={()=>setMenu(!menu)}>Marketplace {menu?'⌃':'⌄'}</button></header>{menu&&<div className="amarket-local-menu"><MenuItems onSelect={select}/></div>}<div className="amarket-layout"><aside className="amarket-sidebar"><label htmlFor="amarket-search">Find a marketplace guide</label><input id="amarket-search" value={query} onChange={e=>setQuery(e.target.value)} placeholder="Search documentation"/>{categories.map((name,i)=><section key={name}><h3>{name}</h3>{guides.filter(g=>g.group===i&&`${g.title} ${g.summary}`.toLowerCase().includes(query.toLowerCase())).map(g=><button key={g.id} className={selected===g.id?'amarket-active':''} onClick={()=>select(g.id)}>{g.title}</button>)}</section>)}</aside><main className="amarket-article" ref={article}><div className="amarket-crumb">Documentation / Marketplace / {categories[guide.group]}</div><span className="amarket-kicker">DEVELOPER GUIDE</span><h1>{guide.title}</h1><p className="amarket-lead">{guide.intro}</p><div className="amarket-note">Independent implementation guide · Examples are illustrative and can be adapted to your own CRM.</div>{guide.sections.map(([title,body],i)=><section id={'amarket-section-'+i} key={title}><h2>{title}</h2><p>{body}</p></section>)}<section id="amarket-example"><h2>Implementation example</h2><div className="amarket-code"><div><span>Example</span><button onClick={async()=>{try{await navigator.clipboard.writeText(guide.code);setCopied(true)}catch{setCopied(false)}}}>{copied?'Copied':'Copy code'}</button></div><pre><code>{guide.code}</code></pre></div></section><section id="amarket-practice"><h2>Try it yourself</h2><label className="amarket-task"><input type="checkbox" checked={checked} onChange={e=>setChecked(e.target.checked)}/>{guide.task}</label></section><div className="amarket-feedback">Was this guide useful? <button aria-pressed={feedback===true} onClick={()=>setFeedback(true)}>Yes</button><button aria-pressed={feedback===false} onClick={()=>setFeedback(false)}>No</button>{feedback!==null&&<span>Thanks for your feedback.</span>}</div><div className="amarket-next">{index>0&&<button onClick={()=>select(guides[index-1].id)}>← {guides[index-1].title}</button>}{index<guides.length-1&&<button onClick={()=>select(guides[index+1].id)}>{guides[index+1].title} →</button>}</div><footer>Alchemize Developer Documentation · Marketplace guides</footer></main><aside className="amarket-toc"><h3>On this page</h3>{[...guide.sections.map(([title],i)=>[title,'amarket-section-'+i]),['Implementation example','amarket-example'],['Try it yourself','amarket-practice']].map(([title,id])=><button key={id} onClick={()=>document.getElementById(id)?.scrollIntoView({behavior:'smooth',block:'start'})}>{title}</button>)}</aside></div></div>,document.body);
}
