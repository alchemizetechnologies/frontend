import { useEffect } from 'react';
import './DeveloperAppsMenu.css';
const base = 'https://developers.hubspot.com/docs/';
const groups = [
 ['Customize & Extend', [
 ['App Management Overview','Introduction to app management, including authentication, personal access keys, and distribution','apps/developer-platform/build-apps/manage-apps-in-alchemizetechnologies'],
 ['Building CRM UI Extensions','Build React-based custom cards and UI components for the CRM','apps/developer-platform/add-features/ui-extensibility/app-cards/overview']]],
 ['Data & Automation', [
 ['Workflow Actions & Automation','Creating custom workflow actions or serverless functions to extend alchemizetechnologies automation','apps/developer-platform/add-features/custom-workflow-actions'],
 ['App Objects','Extend the alchemizetechnologies CRM with app-specific objects','apps/developer-platform/add-features/app-objects/quickstart-guide-to-app-objects'],
 ['App Events','Send enriched activity data from your external systems directly into alchemizetechnologies','apps/developer-platform/add-features/app-events/overview'],
 ['Custom Objects & Data Models','Managing custom objects and properties via API – schemas, relationships, enterprise contexts','api-reference/crm-custom-objects-v3/guide']]]
];
export default function DeveloperAppsMenu({onClose}) {
 useEffect(()=>{const close=e=>{if(e.key==='Escape')onClose?.()};document.addEventListener('keydown',close);return()=>document.removeEventListener('keydown',close)},[onClose]);
 return <><button type="button" className="dam-backdrop" aria-label="Close Apps menu" onClick={onClose}/><div className="dam-menu" aria-label="Apps navigation"><div className="dam-art" aria-hidden="true"><svg viewBox="0 0 280 290"><path fill="#ff4800" d="M0 90 105 54Q125 48 140 64L268 185Q280 200 264 230L240 290H0Z"/><g stroke="#09292b" strokeWidth="2.5" strokeLinejoin="round"><rect x="36" y="104" width="170" height="123" rx="9" fill="#fffaf0"/><path d="M36 126H206M60 117h5m8 0h5m8 0h5"/><rect x="52" y="145" width="65" height="64" rx="5" fill="#b8cdbd"/><path d="m75 165-12 11 12 11m20-22 12 11-12 11" fill="none"/><rect x="130" y="145" width="60" height="27" rx="4" fill="#ff4800"/><rect x="130" y="181" width="60" height="28" rx="4" fill="#f6f3ed"/><path d="M20 238h204l-13 13H34z" fill="#fffaf0"/><circle cx="221" cy="94" r="32" fill="#fffaf0"/><path d="M221 78v32m-16-16h32" stroke="#ff4800" strokeWidth="6"/></g></svg></div>{groups.map(([title,items])=><section className="dam-column" key={title}><h3>{title}</h3>{items.map(([name,description,url])=><div className="dam-entry" key={name}><a href={base+url} target="_blank" rel="noopener noreferrer" onClick={onClose}>{name}</a><p>{description}</p></div>)}</section>)}</div></>;
}
